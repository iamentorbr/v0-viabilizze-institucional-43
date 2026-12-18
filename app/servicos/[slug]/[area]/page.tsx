import { PagePhoto } from "@/components/home-photo"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle, ChevronRight, FileCheck, MessageCircle } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { RegulatoryAreas } from "@/components/regulatory-areas"
import { RelatedBlogArticles } from "@/components/blog-section"
import { regulatoryAreas, regulatoryBase, regulatoryWhatsApp } from "@/lib/regulatory-data"

type Params = Promise<{ slug: string; area: string }>

export function generateStaticParams() {
  return regulatoryAreas.map(area => ({ slug: "assessoria-regulatoria", area: area.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, area } = await params
  const data = slug === "assessoria-regulatoria" && regulatoryAreas.find(item => item.slug === area)
  if (!data) return { title: "Serviço não encontrado" }
  return { title: data.title + " | Viabilizze Assessoria Industrial", description: data.description }
}

export default async function RegulatoryAreaPage({ params }: { params: Params }) {
  const { slug, area } = await params
  const data = slug === "assessoria-regulatoria" && regulatoryAreas.find(item => item.slug === area)
  if (!data) notFound()

  const process = [
    ["Diagnóstico inicial", "Levantamento das características da empresa, do produto e da atividade."],
    ["Planejamento regulatório", "Identificação dos requisitos aplicáveis, prioridades e escopo de trabalho."],
    ["Documentação e adequação", "Organização dos documentos e suporte às ações definidas."],
    ["Acompanhamento", "Apoio no acompanhamento das etapas e das pendências previstas no escopo."],
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header sticky />
      <nav aria-label="Localização da página" className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-4 flex items-center flex-wrap gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link href="/#servicos" className="hover:text-primary">Serviços</Link>
          <ChevronRight className="size-3" aria-hidden="true" />
          <Link href={regulatoryBase} className="hover:text-primary">Assessoria Regulatória</Link>
          <ChevronRight className="size-3" aria-hidden="true" />
          <span aria-current="page" className="text-foreground font-semibold">{data.label}</span>
        </div>
      </nav>
      <section className="py-14 lg:py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.45fr)] items-center gap-7 lg:gap-12">
          <div>
          <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6">
            <FileCheck className="size-7 text-primary-foreground" aria-hidden="true" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 text-balance">{data.title}</h1>
          <p className="max-w-3xl text-lg text-secondary-foreground/80 leading-relaxed mb-7">{data.description}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><a href={regulatoryWhatsApp(data.label)} target="_blank" rel="noopener noreferrer">Solicitar avaliação <ArrowRight className="size-4" /></a></Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent text-secondary-foreground border-secondary-foreground/40 hover:bg-secondary-foreground/10 hover:text-secondary-foreground"><a href="#especialidades">Ver serviços</a></Button>
          </div>
          </div>
          <PagePhoto name={area === "mapa" ? "industria" : area === "anvisa" ? "regulatorio" : "planejamento"} className="mt-0 lg:h-56" />
        </div>
      </section>
      <section id="especialidades" className="scroll-mt-28 py-14 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Serviços especializados</h2>
          <p className="text-muted-foreground mb-8">A atuação é definida de acordo com o produto, a atividade, a autoridade competente e a avaliação técnica de cada demanda.</p>
          <div className="grid md:grid-cols-2 gap-5">
            {data.services.map(service => (
              <article id={service.id} key={service.id} className="scroll-mt-28 flex flex-col rounded-xl border border-border bg-card p-6 target:border-primary target:ring-2 target:ring-primary/20">
                <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{service.description}</p>
                <a className="mt-auto flex gap-2 items-center text-sm font-semibold text-primary hover:underline" href={regulatoryWhatsApp(data.label, service.title)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" aria-hidden="true" /> Solicitar orçamento
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-muted py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold mb-4">Para quem é a assessoria?</h2>
            <p className="leading-relaxed text-muted-foreground">{data.audience}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Benefícios para sua empresa</h2>
            <ul className="space-y-4">
              {data.benefits.map(benefit => <li key={benefit} className="flex gap-3 items-start"><CheckCircle className="size-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />{benefit}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <h2 className="text-2xl font-bold mb-7">Nossa metodologia</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {process.map(([title, description], index) => (
              <li key={title} className="rounded-xl border border-border p-5">
                <span className="bg-primary text-primary-foreground size-9 rounded-full flex items-center justify-center font-bold mb-4">{index+1}</span>
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </li>
            ))}
          </ol>
          <h2 className="text-2xl font-bold mt-12 mb-5">Perguntas frequentes</h2>
          <div className="divide-y divide-border rounded-xl border border-border">
            {data.faq.map(item => (
              <details key={item.question} className="px-5 py-4">
                <summary className="cursor-pointer font-semibold">{item.question}</summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-secondary py-12 text-secondary-foreground text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Converse com nossa equipe técnica</h2>
          <p className="text-secondary-foreground/80 max-w-2xl mx-auto mb-6">Conte-nos sobre sua empresa para avaliarmos as necessidades e definirmos a melhor forma de apoio regulatório.</p>
          <Button asChild size="lg"><a href={regulatoryWhatsApp(data.label)} target="_blank" rel="noopener noreferrer">Solicitar avaliação regulatória <ArrowRight className="size-4" /></a></Button>
        </div>
      </section>
      <RelatedBlogArticles serviceHref={regulatoryBase + "/" + data.slug} />
      <RegulatoryAreas exclude={data.slug} />
      <Footer />
    </main>
  )
}
