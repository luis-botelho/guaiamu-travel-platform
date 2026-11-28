import { NextResponse } from "next/server";

/** Place Details (Places API New). A chave fica apenas no servidor. */
export async function GET(request: Request) {
  const placeId = new URL(request.url).searchParams.get("placeId");
  const key = process.env.GOOGLE_MAPS_SERVER_KEY ?? process.env.GOOGLE_MAPS_API_KEY;

  if (!placeId) {
    return NextResponse.json({ error: "placeId obrigatório" }, { status: 400 });
  }
  if (!key) {
    return NextResponse.json({ error: "Places API não configurada" }, { status: 503 });
  }

  try {
    const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask":
          "id,displayName,formattedAddress,googleMapsUri,rating,userRatingCount,photos,reviews",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Falha ao consultar o Google Places" }, { status: 502 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = await response.json();

    return NextResponse.json({
      name: data.displayName?.text ?? "Local no Google",
      address: data.formattedAddress,
      rating: data.rating,
      userRatingCount: data.userRatingCount,
      photoName: data.photos?.[0]?.name,
      reviews: (data.reviews ?? []).slice(0, 3).map((review: { text?: { text?: string }; rating?: number; authorAttributions?: Array<{ displayName?: string }> }) => ({
        text: review.text?.text ?? "",
        rating: review.rating,
        author: review.authorAttributions?.[0]?.displayName ?? "Visitante Google",
      })),
      url: data.googleMapsUri,
    });
  } catch {
    return NextResponse.json({ error: "Places API indisponível" }, { status: 502 });
  }
}
