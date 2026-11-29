/**
 * Utilitários de compartilhamento da comunidade Guaiamu.
 *
 * Tudo roda no cliente e não depende de backend do Guaiamu: a URL é montada a
 * partir da origem atual (útil em localhost, preview e produção). O
 * compartilhamento nativo ou os links abrem o serviço escolhido pelo usuário
 * com título e link da página; em caso de indisponibilidade, há fallback para
 * copiar o link.
 */

export type ShareResult = "shared" | "copied" | "failed";

/** Monta uma URL absoluta quando há window; no servidor devolve a URL relativa. */
export function buildShareUrl(path: string, params: Record<string, string> = {}): string {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const normalized = /^https?:\/\//i.test(path)
    ? path
    : `${origin}${path.startsWith("/") ? path : `/${path}`}`;

  const query = Object.entries(params)
    .filter(([, value]) => Boolean(value))
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");

  if (!query) return normalized;

  // Inserir a query antes do fragmento para não transformá-la em âncora.
  const hashIndex = normalized.indexOf("#");
  const base = hashIndex >= 0 ? normalized.slice(0, hashIndex) : normalized;
  const hash = hashIndex >= 0 ? normalized.slice(hashIndex) : "";
  return `${base}${base.includes("?") ? "&" : "?"}${query}${hash}`;
}

/** Copia texto para a área de transferência, com fallback legado para HTTP. */
export async function copyToClipboard(value: string): Promise<boolean> {
  if (typeof document === "undefined") return false;

  try {
    if (window.navigator?.clipboard?.writeText) {
      await window.navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Permissão negada ou contexto inseguro: tenta o caminho legado abaixo.
  }

  try {
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.top = "-9999px";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(field);
    return copied;
  } catch {
    return false;
  }
}

function isShareCancelled(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    (error as { name?: unknown }).name === "AbortError"
  );
}

/**
 * Abre o compartilhamento nativo quando disponível; caso contrário (ou em caso
 * de erro que não seja cancelamento do usuário) copia a URL para a área de
 * transferência. Cancelar a sheet nativa não dispara uma cópia involuntária.
 */
export async function shareOrCopy({
  title,
  text,
  url,
}: {
  title: string;
  text: string;
  url: string;
}): Promise<ShareResult> {
  if (typeof window === "undefined") return "failed";

  if (typeof window.navigator.share === "function") {
    try {
      await window.navigator.share({ title, text, url });
      return "shared";
    } catch (error) {
      if (isShareCancelled(error)) return "failed";
    }
  }

  return (await copyToClipboard(url)) ? "copied" : "failed";
}

/** Monta URL do WhatsApp com texto e link da página; abrir o app/envio depende do usuário. */
export function whatsappIntent(text: string, url: string): string {
  const message = [text.trim(), url.trim()].filter(Boolean).join("\n\n");
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
