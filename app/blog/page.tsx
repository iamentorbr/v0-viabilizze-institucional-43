import { PagePhoto } from "@/components/home-photo"
import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogCard } from "@/components/blog-section"
import { articles, blogCategories, siteUrl, articleHref } from "@/lib/blog"

const title = "Viabilizze Blog | Mercado de alimentos e bebidas"
const description = "Informação técnica sobre importação, MAPA, ANVISA, fiscalização, regularização industrial, desenvolvimento de bebidas e gestão da produção."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteUrl + "/blog" },
  openGraph: { title, description, url: siteUrl + "/blog", siteName: "Viabilizze", locale: "pt_BR", type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

const categoryIds = ["importacao", "regulatorio", "fiscalizacao-qualidade", "desenvolvimento-negocios"]

export default function BlogPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: siteUrl + "/blog",
    inLanguage: "pt-BR",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((article, i) => ({ "@type": "ListItem", position: i + 1, url: siteUrl + articleHref(article.slug), name: article.title })),
    },
  }

  return (
    <main className="min-h-screen bg-background">
      <Header sticky />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <nav aria-label="Localização da página" className="container mx-auto px-4 lg:px-8 py-4 text-sm flex items-center gap-2 text-muted-foreground">
        <Link href="/" className="hover:text-primary">Home</Link><ChevronRight className="size-4" aria-hidden="true" /><span aria-current="page" className="text-foreground font-semibold">Blog</span>
      </nav>
      <section className="bg-secondary text-secondary-foreground py-14 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] items-center gap-7 lg:gap-12">
          <div>
          <p className="text-primary text-sm uppercase font-semibold tracking-wider mb-3">Viabilizze Blog</p>
          <h1 className="text-3xl md:text-5xl font-bold text-balance max-w-4xl mb-5">Conhecimento técnico para o mercado de alimentos e bebidas</h1>
          <p className="text-lg leading-relaxed text-secondary-foreground/80 max-w-3xl">Guias práticos para planejar, regularizar, produzir e expandir sua indústria. Explore informações sobre ANVISA, MAPA, importação, licenciamentos, qualidade e desenvolvimento de negócios.</p>
          </div>
          <PagePhoto name="planejamento" className="mt-0 lg:h-48" />
        </div>
      </section>
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <p className="mb-4 text-sm font-medium text-muted-foreground">{articles.length} artigos técnicos</p>
        <nav aria-label="Categorias do blog" className="flex flex-wrap gap-2 pb-8 border-b border-border">
          {blogCategories.map((category, i) => <a key={category} href={"#" + categoryIds[i]} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary">{category}</a>)}
        </nav>
        {blogCategories.map((category, i) => (
          <section key={category} id={categoryIds[i]} className="scroll-mt-28 pt-10 pb-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{category}</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {articles.filter(article => article.category === category).map(article => <BlogCard key={article.slug} article={article} homePhoto />)}
            </div>
          </section>
        ))}
      </div>
      <section className="bg-secondary py-12 text-secondary-foreground text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Vamos conversar sobre seu projeto?</h2>
          <p className="max-w-2xl mx-auto text-secondary-foreground/80 mb-6">Conheça as soluções de assessoria da Viabilizze para sua indústria.</p>
          <Link href="/#servicos" className="inline-flex bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-md px-5 py-3">Conhecer serviços</Link>
        </div>
      </section>
      <Footer />
    </main>
  )
}
