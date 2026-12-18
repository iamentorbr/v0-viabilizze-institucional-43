import { ImageResponse } from "next/og"
import { getArticle } from "@/lib/blog"

export const alt = "Viabilizze Blog | Conteúdo técnico para a indústria de alimentos e bebidas"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug)
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#171717", color: "white", borderTop: "14px solid #e66919" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", fontSize: 27 }}>
        <div style={{ display: "flex", fontWeight: 700, color: "#ff8a37" }}>VIABILIZZE BLOG</div>
        <div style={{ display: "flex", color: "#d4d4d4", fontSize: 21 }}>Assessoria Industrial</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 1070 }}>
        <div style={{ display: "flex", fontSize: 26, fontWeight: 600, color: "#ff8a37", marginBottom: 16 }}>{article?.category ?? "Indústria de alimentos e bebidas"}</div>
        <div style={{ display: "flex", fontSize: 53, fontWeight: 700, lineHeight: 1.16 }}>{article?.title ?? "Informação técnica para sua indústria"}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderTop: "1px solid #555", paddingTop: 22, color: "#e5e5e5", fontSize: 23 }}>www.assessoriaviabilizze.com.br</div>
    </div>,
    size,
  )
}
