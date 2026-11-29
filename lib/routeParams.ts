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
    return new URL(candidate).origin;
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

/** Parâmetros de rota podem chegar codificados ou corrompidos; nunca lançar. */
export function decodeRouteParam(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
