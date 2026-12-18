import { ImageResponse } from "next/og"

export const alt = "Viabilizze Blog | Mercado de alimentos e bebidas"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#171717", color: "white", borderTop: "14px solid #e66919" }}>
      <div style={{ display: "flex", color: "#ff8a37", fontSize: 30, fontWeight: 700 }}>VIABILIZZE BLOG</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 63, fontWeight: 700, lineHeight: 1.15 }}>Conhecimento técnico para a indústria de alimentos e bebidas</div>
        <div style={{ display: "flex", marginTop: 22, color: "#d4d4d4", fontSize: 27 }}>Importação · Regulatórios · Qualidade · Negócios</div>
      </div>
      <div style={{ display: "flex", borderTop: "1px solid #555", paddingTop: 22, color: "#e5e5e5", fontSize: 23 }}>www.assessoriaviabilizze.com.br</div>
    </div>,
    size,
  )
}
