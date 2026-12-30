import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/routeParams";

/** Rotas sem valor de índice: APIs, área do operador e área pessoal. */
const PRIVATE_PATHS = [
  "/api/",
  "/profile",
  "/messages",
  "/business/dashboard",
  "/business/claim",
  "/business/claim/success",
];

/** Robots usados por mecanismos de resposta/citação; o grupo explícito evita bloqueio por interpretação. */
const CITATION_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl();
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      { userAgent: CITATION_CRAWLERS, allow: "/", disallow: PRIVATE_PATHS },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
