import { NextResponse } from "next/server";

const PLACE_ID = /^[A-Za-z0-9_-]{1,255}$/;
const PHOTO_NAME = /^places\/[A-Za-z0-9_-]{1,128}\/photos\/[A-Za-z0-9_-]{1,128}$/;

// Limite leve em memória por IP (processo local); não é um controle distribuído.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 20;
const MAX_BUCKETS = 2_000;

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

type PlacesResponse = {
  displayName?: { text?: string };
  formattedAddress?: string;
  googleMapsUri?: string;
  rating?: number;
  userRatingCount?: number;
  photos?: Array<{ name?: string }>;
  reviews?: Array<{
    text?: { text?: string };
    rating?: number;
    authorAttributions?: Array<{ displayName?: string }>;
  }>;
};

/** Aceita apenas links https do Google; qualquer outro esquema/host é descartado. */
function safeMapsUrl(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    const isGoogle = host === "maps.app.goo.gl" || /(^|\.)google\.[a-z.]+$/.test(host);
    return url.protocol === "https:" && isGoogle ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

/** Place Details (Places API New). A chave fica apenas no servidor. */
export async function GET(request: Request) {
  // A vitrine estática não roda proxies; a camada Places permanece opcional.
  if (process.env.STATIC_EXPORT === "1") {
    return NextResponse.json({ error: "Indisponível na vitrine estática" }, { status: 503 });
  }

  const slot = takeSlot(request);
  if (!slot.allowed) {
    return NextResponse.json(
      { error: "Muitas requisições" },
      { status: 429, headers: { "Retry-After": String(slot.retryAfter), "Cache-Control": "no-store" } },
    );
  }

  const placeId = new URL(request.url).searchParams.get("placeId") ?? "";
  const key = process.env.GOOGLE_MAPS_SERVER_KEY;

  if (!PLACE_ID.test(placeId)) {
    return NextResponse.json({ error: "placeId obrigatório ou inválido" }, { status: 400 });
  }
  if (!key) {
    return NextResponse.json({ error: "Places API não configurada" }, { status: 503 });
  }

  try {
    const response = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask":
          "id,displayName,formattedAddress,googleMapsUri,rating,userRatingCount,photos,reviews",
      },
      redirect: "error",
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Falha ao consultar o Google Places" }, { status: 502 });
    }

    const data = (await response.json()) as PlacesResponse;
    const photoName = data.photos?.[0]?.name;

    return NextResponse.json({
      name: data.displayName?.text ?? "Local no Google",
      address: data.formattedAddress,
      rating: data.rating,
      userRatingCount: data.userRatingCount,
      photoName: photoName && PHOTO_NAME.test(photoName) ? photoName : undefined,
      reviews: (data.reviews ?? []).slice(0, 3).map((review) => ({
        text: (review.text?.text ?? "").slice(0, 600),
        rating: review.rating,
        author: (review.authorAttributions?.[0]?.displayName ?? "Visitante Google").slice(0, 120),
      })),
      url: safeMapsUrl(data.googleMapsUri),
    });
  } catch {
    return NextResponse.json({ error: "Places API indisponível" }, { status: 502 });
  }
}
