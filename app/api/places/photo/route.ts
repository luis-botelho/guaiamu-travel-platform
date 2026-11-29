import { NextResponse } from "next/server";

const PHOTO_NAME = /^places\/[A-Za-z0-9_-]{1,128}\/photos\/[A-Za-z0-9_-]{1,128}$/;
const ALLOWED_WIDTHS = [100, 240, 400, 800, 1200] as const;

// Limite leve em memória por IP (processo local); não é um controle distribuído.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;
const MAX_BUCKETS = 2_000;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

/** Nunca registra valores de chave nem o IP completo em logs. */
function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
  return ip.slice(0, 64);
}

function takeSlot(request: Request): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  const key = clientKey(request);
  const current = buckets.get(key);

  if (!current || current.resetAt <= now) {
    if (buckets.size >= MAX_BUCKETS) {
      for (const [entry, value] of buckets) {
        if (value.resetAt <= now) buckets.delete(entry);
      }
      if (buckets.size >= MAX_BUCKETS) buckets.clear();
    }
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  if (current.count >= MAX_REQUESTS) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) };
  }
  current.count += 1;
  return { allowed: true, retryAfter: 0 };
}

function limited(retryAfter: number) {
  return NextResponse.json(
    { error: "Muitas requisições" },
    { status: 429, headers: { "Retry-After": String(retryAfter), "Cache-Control": "no-store" } },
  );
}

/** Lê o corpo com teto de tamanho, sem acumular mais que MAX_PHOTO_BYTES. */
async function readPhoto(buffer: ReadableStream<Uint8Array> | null): Promise<ArrayBuffer | null> {
  if (!buffer) return null;
  const reader = buffer.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_PHOTO_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const result = new ArrayBuffer(total);
  const view = new Uint8Array(result);
  let offset = 0;
  for (const chunk of chunks) {
    view.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return result;
}

/** Proxy de foto do Places API para não expor a chave no navegador. */
export async function GET(request: Request) {
  // A vitrine estática não roda proxies; a camada Places permanece opcional.
  if (process.env.STATIC_EXPORT === "1") {
    return NextResponse.json({ error: "Indisponível na vitrine estática" }, { status: 503 });
  }

  const slot = takeSlot(request);
  if (!slot.allowed) return limited(slot.retryAfter);

  const params = new URL(request.url).searchParams;
  const name = params.get("name") ?? "";
  const requestedWidth = Number(params.get("maxWidth") ?? 400);
  const maxWidth = ALLOWED_WIDTHS.includes(requestedWidth as (typeof ALLOWED_WIDTHS)[number])
    ? requestedWidth
    : 400;
  const key = process.env.GOOGLE_MAPS_SERVER_KEY;

  if (!PHOTO_NAME.test(name)) {
    return NextResponse.json({ error: "Nome de foto inválido" }, { status: 400 });
  }
  if (!key) {
    return NextResponse.json({ error: "Places API não configurada" }, { status: 503 });
  }

  try {
    const response = await fetch(`https://places.googleapis.com/v1/${name}/media?maxWidthPx=${maxWidth}`, {
      headers: { "X-Goog-Api-Key": key },
      redirect: "error",
      next: { revalidate: 86400 },
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Foto indisponível" }, { status: 502 });
    }

    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.startsWith("image/")) {
      return NextResponse.json({ error: "Foto indisponível" }, { status: 502 });
    }

    const declaredLength = Number(response.headers.get("content-length") ?? "");
    if (Number.isFinite(declaredLength) && declaredLength > MAX_PHOTO_BYTES) {
      return NextResponse.json({ error: "Foto indisponível" }, { status: 502 });
    }

    const photo = await readPhoto(response.body);
    if (!photo) {
      return NextResponse.json({ error: "Foto indisponível" }, { status: 502 });
    }

    return new NextResponse(photo, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Foto indisponível" }, { status: 502 });
  }
}
