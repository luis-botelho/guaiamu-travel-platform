#!/usr/bin/env node
/**
 * Smoke test HTTP das rotas públicas do Guaiamu.
 * Node puro (fetch nativo), sem dependências e sem leitura de arquivos de ambiente.
 *
 * Uso:
 *   npm run smoke
 *   BASE_URL=https://guaiamu.example.com npm run smoke
 *   SMOKE_TIMEOUT_MS=20000 npm run smoke
 */

const DEFAULT_BASE_URL = "http://localhost:3000";
const DEFAULT_TIMEOUT_MS = 10_000;

const PUBLIC_ROUTES = [
  "/",
  "/map",
  "/community",
  "/packages",
  "/feed",
  "/itinerary",
  "/search",
  "/transport",
  "/profile",
  "/messages",
  "/business/claim",
  "/business/claim/success",
  "/business/dashboard",
  "/privacy",
  "/terms",
  "/guide/capitao-renan",
  "/post/lagoa-azul-antes-das-onze",
  "/business/rest-canto-caiçara",
  "/business/rest-canto-cai%C3%A7ara",
  "/experience/ilhas-paradisiacas",
];

const SEO_ROUTES = ["/robots.txt", "/sitemap.xml"];
const PRIVATE_UI_ROUTES = ["/profile", "/messages", "/business/claim", "/business/claim/success", "/business/dashboard", "/search", "/feed", "/itinerary"];

// Apenas nomes de configuração: nunca lemos nem imprimimos valores de chaves.
const LEAK_PATTERNS = [
  { label: "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY", pattern: /NEXT_PUBLIC_GOOGLE_MAPS_API_KEY/i },
  { label: ".env.local", pattern: /\.env\.local/i },
];

const configuredSite = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.VERCEL_URL?.trim() || "";

let failures = 0;
let warnings = 0;

function ok(message) {
  console.log(`  ok    ${message}`);
}

function warn(message) {
  warnings += 1;
  console.warn(`  warn  ${message}`);
}

function fail(message) {
  failures += 1;
  console.error(`  FAIL  ${message}`);
}

function readBaseUrl() {
  const raw = process.env.BASE_URL?.trim() || DEFAULT_BASE_URL;
  let url;

  try {
    url = new URL(raw);
  } catch {
    throw new Error(`BASE_URL inválida: ${raw}`);
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(`BASE_URL deve usar http ou https: ${raw}`);
  }
  if (url.search || url.hash) {
    throw new Error("BASE_URL não deve conter query string nem hash");
  }
  if (url.username || url.password) {
    throw new Error("BASE_URL não deve conter credenciais");
  }
  if (!url.pathname.endsWith("/")) {
    url.pathname += "/";
  }
  url.search = "";
  url.hash = "";

  return url;
}

function readTimeoutMs() {
  const raw = process.env.SMOKE_TIMEOUT_MS?.trim();
  if (!raw) return DEFAULT_TIMEOUT_MS;

  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`SMOKE_TIMEOUT_MS deve ser um inteiro positivo: ${raw}`);
  }
  return parsed;
}

async function get(path, baseUrl, timeoutMs) {
  const url = new URL(path.replace(/^\//, ""), baseUrl);
  const response = await fetch(url, {
    method: "GET",
    headers: { accept: "text/html,text/plain,application/xml;q=0.9,*/*;q=0.8" },
    redirect: "follow",
    signal: AbortSignal.timeout(timeoutMs),
  });
  const body = await response.text();
  return { response, body };
}

function describeFetchError(path, error) {
  const reason = error?.name === "TimeoutError" ? "timeout" : error?.message || "erro desconhecido";
  fail(`${path} — não foi possível buscar (${reason})`);
}

function checkLeaks(path, body) {
  for (const { label, pattern } of LEAK_PATTERNS) {
    if (pattern.test(body)) {
      fail(`${path} — HTML expõe configuração de chave: ${label}`);
    }
  }
}

/** Remove script/style/comentários para avaliar apenas conteúdo efetivamente visível. */
function visibleHtml(body) {
  return body
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
}

function checkDemoSeal(path, body) {
  if (path !== "/") return;
  if (/demonstra(?:ção|cão)/i.test(visibleHtml(body))) {
    ok(`${path} — selo "Demonstração" visível`);
  } else {
    fail(`${path} — selo "Demonstração" ausente no conteúdo visível`);
  }
}

function checkCanonical(path, body) {
  const tags = body.match(/<link\b[^>]*rel\s*=\s*["']canonical["'][^>]*>/gi) ?? [];
  const hrefs = tags
    .map((tag) => tag.match(/href\s*=\s*["']([^"']+)["']/i)?.[1] ?? "")
    .filter(Boolean);

  if (!configuredSite) {
    if (path === "/") {
      warn(`${path} — NEXT_PUBLIC_SITE_URL/VERCEL_URL ausente; canonical usa fallback localhost`);
    }
    return;
  }

  if (hrefs.length === 0) {
    if (!PRIVATE_UI_ROUTES.includes(path)) fail(`${path} — canonical ausente apesar de URL pública configurada`);
    return;
  }
  if (hrefs.some((href) => /localhost/i.test(href))) {
    fail(`${path} — canonical ainda aponta para localhost apesar de URL pública configurada`);
    return;
  }
  if (path === "/") {
    ok(`${path} — canonical não aponta para localhost`);
  }
}

function hasNoIndex(body, headers) {
  const headerValue = headers.get("x-robots-tag");
  if (headerValue && /\bnoindex\b/i.test(headerValue)) return true;

  const metaTags = body.match(/<meta\b[^>]*>/gi) ?? [];
  return metaTags.some(
    (tag) =>
      /\bname\s*=\s*["']?(?:robots|googlebot)\b/i.test(tag) && /\bnoindex\b/i.test(tag),
  );
}

async function checkPublicRoutes(baseUrl, timeoutMs) {
  console.log("\n[1/2] Rotas públicas — HTTP 200, higiene e honestidade da demo");
  let okRoutes = 0;

  for (const path of PUBLIC_ROUTES) {
    try {
      const { response, body } = await get(path, baseUrl, timeoutMs);

      if (response.status === 200) {
        okRoutes += 1;
        ok(`${path} — 200`);
      } else {
        fail(`${path} — esperado 200, recebido ${response.status}`);
      }

      checkLeaks(path, body);
      checkDemoSeal(path, body);
      checkCanonical(path, body);
    } catch (error) {
      describeFetchError(path, error);
    }
  }

  return okRoutes;
}

async function checkSeoRoutes(baseUrl, timeoutMs) {
  console.log("\n[2/2] SEO — robots.txt, sitemap.xml e noindex em rotas privadas");

  for (const path of SEO_ROUTES) {
    try {
      const { response } = await get(path, baseUrl, timeoutMs);
      if (response.status === 200) {
        ok(`${path} — 200`);
      } else {
        fail(`${path} — esperado 200, recebido ${response.status} (regressão de SEO)`);
      }
    } catch (error) {
      describeFetchError(path, error);
    }
  }

  for (const path of PRIVATE_UI_ROUTES) {
    try {
      const { response, body } = await get(path, baseUrl, timeoutMs);
      if (response.status !== 200) {
        fail(`${path} — esperado 200, recebido ${response.status}`);
        continue;
      }
      if (hasNoIndex(body, response.headers)) {
        ok(`${path} — noindex presente`);
      } else {
        fail(`${path} — sem noindex no HTML/header (regressão de SEO)`);
      }
    } catch (error) {
      describeFetchError(path, error);
    }
  }
}

async function main() {
  let baseUrl;
  let timeoutMs;

  try {
    baseUrl = readBaseUrl();
    timeoutMs = readTimeoutMs();
  } catch (error) {
    fail(error.message);
    finish();
    return;
  }

  console.log(`Smoke Guaiamu — base ${baseUrl.href} — timeout ${timeoutMs}ms`);
  const okRoutes = await checkPublicRoutes(baseUrl, timeoutMs);
  await checkSeoRoutes(baseUrl, timeoutMs);

  console.log(
    `\nResumo: ${okRoutes}/${PUBLIC_ROUTES.length} rotas públicas com 200; ${failures} falha(s); ${warnings} aviso(s).`,
  );
  finish();
}

function finish() {
  console.log(failures === 0 ? "Smoke: PASSOU" : "Smoke: FALHOU");
  process.exitCode = failures === 0 ? 0 : 1;
}

await main();
