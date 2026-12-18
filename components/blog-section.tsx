import Link from "next/link"
import { ArrowRight, BookOpen, Clock3, ChevronRight } from "lucide-react"
import { articles, articleHref, readingTime } from "@/lib/blog"
import type { BlogArticle, BlogCategory } from "@/lib/blog/types"
import { HomePhoto, type HomePhotoName } from "@/components/home-photo"

const categories: Record<BlogCategory, string> = {
  "Importação": "border-l-primary",
  "Regulatório": "border-l-foreground",
  "Fiscalização e qualidade": "border-l-[#78716c]",
  "Desenvolvimento e negócios": "border-l-[#a64b1c]",
}

const homeArticlePhotos: Record<string, HomePhotoName> = {
  "carga-retida-na-alfandega-o-que-fazer": "importacao",
  "como-regularizar-industria-em-funcionamento": "industria",
  "adequacao-tecnica-industrial": "regulatorio",
  "desenvolvimento-produtos-laboratorios-terceirizados": "laboratorio",
  "como-legalizar-empresa-importadora": "planejamento",
  "licencas-para-abrir-fabrica": "contato",
}

export function BlogCard({ article, homePhoto = false }: { article: BlogArticle; homePhoto?: boolean }) {
  return (
    <article className={`group flex flex-col rounded-xl border border-border border-l-4 ${categories[article.category]} bg-card p-5 sm:p-6 transition-shadow hover:shadow-md`}>
      {homePhoto && <HomePhoto name={homeArticlePhotos[article.slug] ?? "planejamento"} className="h-28 sm:h-32 w-full mb-4" />}
      <div className="flex flex-wrap gap-2 items-center justify-between mb-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{article.category}</span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock3 className="size-3.5" aria-hidden="true" />{readingTime(article)} min</span>
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-card-foreground leading-snug mb-3">
        <Link href={articleHref(article.slug)} className="group-hover:text-primary focus-visible:outline-2 focus-visible:outline-primary outline-offset-4 rounded-sm">{article.title}</Link>
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground mb-6">{article.description}</p>
      <Link href={articleHref(article.slug)} aria-label={"Ler artigo: " + article.title} className="mt-auto flex items-center gap-2 font-semibold text-sm text-primary hover:underline underline-offset-4">
        Ler artigo <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </article>
  )
}

export function BlogSection() {
  return (
    <section id="blog" aria-labelledby="blog-home-title" className="bg-muted py-16 lg:py-24 scroll-mt-24 border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:items-end mb-9">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider mb-3"><BookOpen className="size-4" aria-hidden="true" />Viabilizze Blog</p>
            <h2 id="blog-home-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">Informação para <span className="text-primary">sua indústria</span></h2>
            <p className="text-lg text-muted-foreground max-w-2xl">Guias técnicos sobre importação, legalização, licenciamentos, fiscalização, desenvolvimento de produtos e gestão industrial de alimentos e bebidas.</p>
          </div>
          <Link href="/blog" className="inline-flex shrink-0 self-start lg:self-auto items-center gap-2 bg-primary text-primary-foreground rounded-lg px-5 py-3 text-sm font-semibold hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            Ver todos os {articles.length} artigos <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 6).map(article => <BlogCard key={article.slug} article={article} homePhoto />)}
        </div>
      </div>
    </section>
  )
}

export function RelatedBlogArticles({ serviceHref }: { serviceHref: string }) {
  const matches = articles.filter(article => article.services.some(service => service.href === serviceHref)).slice(0, 3)
  if (!matches.length) return null
  return (
    <section className="py-12 bg-muted border-y border-border">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
          <h2 className="text-2xl font-bold">Conteúdos relacionados</h2>
          <Link href="/blog" className="inline-flex items-center gap-1 text-primary font-semibold text-sm">Viabilizze Blog <ChevronRight className="size-4" /></Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {matches.map(article => <BlogCard key={article.slug} article={article} />)}
        </div>
      </div>
    </section>
  )
}
