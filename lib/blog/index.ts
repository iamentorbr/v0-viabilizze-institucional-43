import { regulatoryArticles } from "./regulatory"
import { importArticles } from "./importacao"
import { qualityArticles } from "./qualidade"
import { businessArticles } from "./negocios"
import type { BlogArticle, BlogCategory } from "./types"

export const siteUrl = "https://www.assessoriaviabilizze.com.br"
export const blogDate = "2026-12-18"

export const blogCategories: BlogCategory[] = ["Importação", "Regulatório", "Fiscalização e qualidade", "Desenvolvimento e negócios"]

const allArticles = [...regulatoryArticles, ...importArticles, ...qualityArticles, ...businessArticles]
const order = [
  "como-importar-bebidas-para-o-brasil",
  "como-legalizar-fabrica-de-bebidas-no-mapa",
  "fiscalizacao-mapa-anvisa-industria-alimentos-bebidas",
  "desenvolvimento-de-produtos-bebidas",
  "como-regularizar-alimentos-na-anvisa",
  "co-packer-terceirizacao-de-bebidas",
  "registro-de-bebidas-no-mapa-sipeagro",
  "importacao-de-alimentos-anvisa",
  "mapa-ou-anvisa-qual-orgao-regula-alimentos-e-bebidas",
  "rotulagem-de-alimentos-e-bebidas",
  "programas-de-autocontrole-boas-praticas-industria",
  "viabilidade-industria-de-bebidas",
]

export const articles = order.map(slug => {
  const article = allArticles.find(item => item.slug === slug)
  if (!article) throw new Error("Artigo não encontrado: " + slug)
  return article
})

export function getArticle(slug: string) {
  return articles.find(article => article.slug === slug)
}

export function readingTime(article: BlogArticle) {
  const words = [article.intro, ...article.sections.flatMap(section => [section.heading, ...section.paragraphs, ...(section.points ?? [])]), ...article.faq.flatMap(item => [item.question, item.answer])].join(" ").trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}

export function articleHref(slug: string) {
  return "/blog/" + slug
}

const seoTitles: Record<string, string> = {
  "como-importar-bebidas-para-o-brasil": "Como importar bebidas para o Brasil: guia MAPA",
  "como-legalizar-fabrica-de-bebidas-no-mapa": "Como legalizar uma fábrica de bebidas no MAPA",
  "fiscalizacao-mapa-anvisa-industria-alimentos-bebidas": "Fiscalização MAPA e ANVISA: checklist industrial",
  "desenvolvimento-de-produtos-bebidas": "Desenvolvimento de bebidas: 6 etapas essenciais",
  "como-regularizar-alimentos-na-anvisa": "Como regularizar alimentos na ANVISA",
  "co-packer-terceirizacao-de-bebidas": "Co-packer de bebidas: como escolher uma fábrica",
  "registro-de-bebidas-no-mapa-sipeagro": "Registro de bebidas no MAPA pelo SIPEAGRO",
  "importacao-de-alimentos-anvisa": "Importação de alimentos: requisitos da ANVISA",
  "mapa-ou-anvisa-qual-orgao-regula-alimentos-e-bebidas": "MAPA ou ANVISA: quem regula alimentos e bebidas?",
  "rotulagem-de-alimentos-e-bebidas": "Rotulagem de alimentos e bebidas: checklist",
  "programas-de-autocontrole-boas-praticas-industria": "Programas de autocontrole e boas práticas na indústria",
  "viabilidade-industria-de-bebidas": "Viabilidade de indústria de bebidas: como avaliar",
}

export function articleSeoTitle(article: BlogArticle) {
  return (seoTitles[article.slug] ?? article.title) + " | Viabilizze"
}
