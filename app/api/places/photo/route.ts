import { NextResponse } from "next/server";

/** Proxy de foto do Places API para não expor a chave no navegador. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const name = params.get("name") ?? "";
  const maxWidth = Math.min(1200, Math.max(100, Number(params.get("maxWidth") ?? 400) || 400));
  const key = process.env.GOOGLE_MAPS_SERVER_KEY ?? process.env.GOOGLE_MAPS_API_KEY;

  if (!/^places\/[^/]+\/photos\/[^/]+$/.test(name)) {
    return NextResponse.json({ error: "Nome de foto inválido" }, { status: 400 });
  }
  if (!key) {
    return NextResponse.json({ error: "Places API não configurada" }, { status: 503 });
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/${name}/media?maxWidthPx=${maxWidth}`,
      { headers: { "X-Goog-Api-Key": key }, next: { revalidate: 86400 } },
    );

    if (!response.ok) {
      return NextResponse.json({ error: "Foto indisponível" }, { status: 502 });
    }

    return new NextResponse(await response.arrayBuffer(), {
      headers: {
        "Content-Type": response.headers.get("content-type") ?? "image/jpeg",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    return NextResponse.json({ error: "Foto indisponível" }, { status: 502 });
  }
}
