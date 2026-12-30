import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Guaiamu — Angra dos Reis & Ilha Grande";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101F59",
          color: "#FFF8E8",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              background: "#48C8F5",
              color: "#101F59",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            G
          </div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
            Guaiamu
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Ilha Grande &amp; Angra dos Reis
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 32, opacity: 0.85 }}>
            Passeios, guias locais e histórias do mar.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Mapa vivo", "Comunidade", "Travessias"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                borderRadius: 999,
                background: "#0969DA",
                color: "#FFFFFF",
                padding: "12px 24px",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
