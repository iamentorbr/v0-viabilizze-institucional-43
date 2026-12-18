import type { MetadataRoute } from "next"
import { services } from "@/lib/services-data"
import { regulatoryAreas, regulatoryHref } from "@/lib/regulatory-data"
import { articles, articleHref, blogDate, siteUrl } from "@/lib/blog"

export default function sitemap(): MetadataRoute.Sitemap {
  const institutional = ["/", "/contato", "/quem-somos", "/global", "/viabilizze-digital", "/viabilizze-digital/calculadora", "/viabilizze-digital/orcamento-viabilidade", "/viabilizze-digital/orcamento-viabilidade/assessoria"]
  return [
    ...institutional.map(path => ({ url: siteUrl + path })),
    ...services.map(service => ({ url: siteUrl + "/servicos/" + service.slug })),
    ...regulatoryAreas.map(area => ({ url: siteUrl + regulatoryHref(area.slug) })),
    { url: siteUrl + "/blog", lastModified: blogDate },
    ...articles.map(article => ({ url: siteUrl + articleHref(article.slug), lastModified: blogDate })),
  ]
}
