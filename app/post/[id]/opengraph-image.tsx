import { ImageResponse } from "next/og";
import { POSTS, getPost } from "@/lib/data";
import { decodeRouteParam } from "@/lib/routeParams";

export const runtime = "nodejs";
export const alt = "História da comunidade Guaiamu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return POSTS.map((post) => ({ id: post.id }));
}

function shorten(value: string, max: number) {
  return value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value;
}

const shell: React.CSSProperties = {
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  background: "#FFF8E8",
  color: "#101F59",
  padding: 72,
  fontFamily: "sans-serif",
};

const pill: React.CSSProperties = {
  display: "flex",
  borderRadius: 999,
  background: "#0969DA",
  color: "#FFFFFF",
  padding: "10px 22px",
  fontSize: 22,
  fontWeight: 700,
  textTransform: "uppercase",
};

const headline: React.CSSProperties = {
  display: "flex",
  fontSize: 58,
  fontWeight: 800,
  lineHeight: 1.08,
  letterSpacing: -1.5,
};

const footer: React.CSSProperties = {
  display: "flex",
  fontSize: 24,
  color: "#0969DA",
  fontWeight: 700,
};

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id: routeId } = await params;
  // Mesmo decode seguro da página: IDs locais podem chegar codificados.
  const post = getPost(decodeRouteParam(routeId));

  // Post publicado só no navegador não existe no servidor: card neutro, sem
  // emprestar título, autor, data ou imagem de outra história do catálogo.
  if (!post) {
    return new ImageResponse(
      (
        <div style={shell}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: -0.5 }}>Guaiamu</div>
            <div style={pill}>Comunidade</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={headline}>História salva neste navegador</div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 26, opacity: 0.72 }}>
              Conteúdo local, disponível apenas no dispositivo de origem.
            </div>
          </div>
          <div style={footer}>guaiamu · cadernos da baía</div>
        </div>
      ),
      size,
    );
  }

  const title = shorten(post.title, 92);
  const date = new Date(`${post.publishedAt}T12:00:00`).toLocaleDateString("pt-BR");

  return new ImageResponse(
    (
      <div style={shell}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: -0.5 }}>Guaiamu</div>
          <div style={pill}>{post.category}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={headline}>{title}</div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 26, opacity: 0.72 }}>
            {post.authorName} · {date} · {post.readMinutes} min de leitura
          </div>
        </div>

        <div style={footer}>guaiamu · cadernos da baía</div>
      </div>
    ),
    size,
  );
}
