import { PagePhoto, articlePhoto } from "@/components/home-photo"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, BookOpen, ChevronRight, Clock3, ExternalLink, MessageCircle } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogCard } from "@/components/blog-section"
import { articles, articleHref, articleSeoTitle, blogDate, getArticle, readingTime, siteUrl } from "@/lib/blog"

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return articles.map(article => ({ slug: article.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const article = getArticle((await params).slug)
  if (!article) return { title: "Artigo não encontrado" }
  const url = siteUrl + articleHref(article.slug)
  return {
    title: articleSeoTitle(article),
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      siteName: "Viabilizze",
      type: "article",
      locale: "pt_BR",
      publishedTime: blogDate,
      authors: ["Viabilizze Assessoria Industrial"],
      section: article.category,
      tags: [article.keyword],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description },
  }
}

export default async function ArticlePage({ params }: { params: Params }) {
  const article = getArticle((await params).slug)
  if (!article) notFound()
  const url = siteUrl + articleHref(article.slug)
  const related = article.related.map(getArticle).filter(item => item !== undefined)
  const whatsapp = "https://wa.me/5518997086083?text=" + encodeURIComponent("Olá! Li o artigo da Viabilizze sobre " + article.keyword + " e gostaria de conversar sobre meu projeto.")
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": url + "#artigo",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        headline: article.title,
        description: article.description,
        datePublished: blogDate,
        dateModified: blogDate,
        inLanguage: "pt-BR",
        articleSection: article.category,
        keywords: article.keyword,
        image: [url + "/opengraph-image"],
        author: { "@type": "Organization", name: "Viabilizze Assessoria Industrial", url: siteUrl },
        publisher: { "@type": "Organization", name: "Viabilizze Assessoria Industrial", url: siteUrl },
        citation: article.sources.map(source => source.url),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: siteUrl + "/blog" },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  }
  return (
    <main className="min-h-screen bg-background">
      <Header sticky />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <nav aria-label="Localização da página" className="container mx-auto px-4 lg:px-8 py-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground">
        <Link className="hover:text-primary" href="/">Home</Link><ChevronRight className="size-4" aria-hidden="true" />
        <Link className="hover:text-primary" href="/blog">Blog</Link><ChevronRight className="size-4" aria-hidden="true" />
        <span aria-current="page" className="font-semibold text-foreground">{article.category}</span>
      </nav>
      <article>
        <header className="bg-secondary py-12 lg:py-16 text-secondary-foreground">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] items-center gap-7 lg:gap-12">
            <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">{article.category}</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-balance mb-5">{article.title}</h1>
            <p className="text-lg leading-relaxed text-secondary-foreground/80 max-w-3xl mb-6">{article.description}</p>
            <div className="flex items-center gap-x-4 gap-y-2 flex-wrap text-sm text-secondary-foreground/80">
              <span className="flex items-center gap-2"><BookOpen className="size-4" aria-hidden="true" />Equipe editorial Viabilizze</span>
              <time dateTime={blogDate}>18 de dezembro de 2026</time>
              <span className="flex items-center gap-1"><Clock3 className="size-4" aria-hidden="true" />{readingTime(article)} min de leitura</span>
            </div>
            </div>
            <PagePhoto name={articlePhoto(article.slug)} className="mt-0 lg:h-48" />
          </div>
        </header>
        <div className="container mx-auto max-w-6xl px-4 lg:px-8 py-10 lg:py-16 grid lg:grid-cols-[minmax(0,1fr)_280px] gap-12">
          <div className="min-w-0">
            <p className="text-lg leading-relaxed text-foreground mb-8">{article.intro}</p>
            <nav aria-label="Sumário do artigo" className="rounded-xl border border-border bg-muted p-5 mb-10">
              <p className="font-bold mb-3">Neste artigo</p>
              <ol className="space-y-2">
                {article.sections.map((section, i) => <li key={section.heading}><a href={"#secao-" + (i + 1)} className="text-sm text-muted-foreground hover:text-primary underline-offset-4 hover:underline">{section.heading}</a></li>)}
                <li><a href="#perguntas-frequentes" className="text-sm text-muted-foreground hover:text-primary">Perguntas frequentes</a></li>
                <li><a href="#fontes" className="text-sm text-muted-foreground hover:text-primary">Fontes oficiais</a></li>
              </ol>
            </nav>
            {article.sections.map((section, i) => (
              <section key={section.heading} id={"secao-" + (i + 1)} className="scroll-mt-28 mb-9">
                <h2 className="text-xl md:text-2xl leading-snug font-bold mb-4">{section.heading}</h2>
                {section.paragraphs.map((paragraph, j) => <p key={j} className="text-base leading-[1.85] text-foreground/90 mb-4">{paragraph}</p>)}
                {section.points && <ul className="list-disc pl-6 space-y-2 marker:text-primary text-foreground/90 leading-relaxed">{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
              </section>
            ))}
            <section id="perguntas-frequentes" className="scroll-mt-28 mb-10">
              <h2 className="text-2xl font-bold mb-5">Perguntas frequentes</h2>
              <div className="space-y-3">{article.faq.map(item => (
                <details key={item.question} className="border border-border rounded-lg px-5 py-4">
                  <summary className="cursor-pointer font-semibold text-base">{item.question}</summary>
                  <p className="mt-3 text-foreground/90 leading-relaxed">{item.answer}</p>
                </details>
              ))}</div>
            </section>
            <section id="fontes" className="scroll-mt-28 border-t border-border pt-6">
              <h2 className="text-xl font-bold mb-4">Fontes oficiais consultadas</h2>
              <ul className="space-y-3">{article.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-start hover:underline text-sm font-medium text-primary"><ExternalLink className="size-4 shrink-0 mt-0.5" aria-hidden="true" />{source.name}</a></li>)}</ul>
              <p className="mt-5 text-sm text-muted-foreground leading-relaxed">Conteúdo informativo. Requisitos específicos e normas podem mudar. A aplicação a cada empresa e produto depende de diagnóstico técnico e da legislação vigente.</p>
            </section>
          </div>
          <aside className="min-w-0">
            <div className="lg:sticky lg:top-28 space-y-5">
              <div className="rounded-xl bg-secondary p-6 text-secondary-foreground">
                <h2 className="text-xl font-bold mb-3">Precisa de apoio técnico?</h2>
                <p className="text-sm leading-relaxed text-secondary-foreground/80 mb-5">Converse com nossa equipe sobre o seu produto ou projeto industrial.</p>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex gap-2 items-center justify-center rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm py-3 px-4"><MessageCircle className="size-4 shrink-0" />Solicitar avaliação</a>
              </div>
              <div className="rounded-xl border border-border p-5">
                <h2 className="text-lg font-bold mb-4">Serviços relacionados</h2>
                <ul className="divide-y divide-border">{article.services.map(service => <li key={service.href}><Link href={service.href} className="flex py-3 gap-2 items-center text-sm font-medium hover:text-primary justify-between">{service.label}<ArrowRight className="size-4 shrink-0" /></Link></li>)}</ul>
              </div>
            </div>
          </aside>
        </div>
      </article>
      <section className="bg-muted py-12 lg:py-16 border-t border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center flex-wrap gap-4 mb-6">
            <h2 className="text-2xl md:text-3xl font-bold">Continue sua leitura</h2>
            <Link href="/blog" className="font-semibold text-primary inline-flex items-center gap-2">Todos os artigos <ArrowRight className="size-4" /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{related.map(item => <BlogCard key={item.slug} article={item} homePhoto />)}</div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
