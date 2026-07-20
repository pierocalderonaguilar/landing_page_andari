import { ImageResponse } from "next/og";

// El runtime de Node falla al prerenderizar esta ruta en Windows
// (@vercel/og llama a fileURLToPath con una ruta que no es file://).
// Con el runtime edge la imagen se genera on-demand y el build pasa.
export const runtime = "edge";

export const alt = "Andari — Automatiza tu negocio en 30 días";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Imagen de Open Graph generada en build. Next la expone en
 * /opengraph-image y completa `og:image` y `twitter:image` automáticamente.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "80px",
          background:
            "linear-gradient(135deg, #0A1F44 0%, #12306B 55%, #2563EB 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            fontWeight: 600,
            color: "#93B4FC",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Andari
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 28,
            fontSize: 76,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          <span>Automatiza tu negocio</span>
          <span>en 30 días, no en 6 meses</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 30,
            color: "rgba(255,255,255,0.7)",
          }}
        >
          Software a medida · Automatización · Agentes de IA
        </div>
      </div>
    ),
    size,
  );
}
