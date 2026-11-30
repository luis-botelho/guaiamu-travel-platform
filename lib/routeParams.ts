/**
 * Helpers compartilhados por metadata, JSON-LD, robots e sitemap.
 * Manter uma única origem evita canonicals divergentes entre rotas.
 */

function normalizedOrigin(value: string | undefined, addHttps: boolean): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : addHttps
      ? `https://${trimmed}`
      : trimmed;

  try {
    const url = new URL(candidate);
    // Preserva o subcaminho do GitHub Pages (ex.: /guaiamu-travel-platform) nos canonicals.
    const path = addHttps ? "" : url.pathname.replace(/\/$/, "");
    return `${url.origin}${path}`;
  } catch {
    return null;
  }
}

/** Base canônica ativa: NEXT_PUBLIC_SITE_URL -> VERCEL_URL (https://) -> localhost. */
export function siteUrl(): string {
  return (
    normalizedOrigin(process.env.NEXT_PUBLIC_SITE_URL, false) ??
    normalizedOrigin(process.env.VERCEL_URL, true) ??
    "http://localhost:3000"
  );
}

/** Mesmo subcaminho usado por next.config.mjs no build estático do Pages. */
export function assetPath(path: string): string {
  return `${process.env.STATIC_EXPORT === "1" ? "/guaiamu-travel-platform" : ""}${path}`;
}

/** Parâmetros de rota podem chegar codificados ou corrompidos; nunca lançar. */
export function decodeRouteParam(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
