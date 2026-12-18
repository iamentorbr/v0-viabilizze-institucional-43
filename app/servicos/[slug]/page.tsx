import { PagePhoto, servicePhoto } from "@/components/home-photo"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RegulatoryAreas } from "@/components/regulatory-areas"
import { RelatedBlogArticles } from "@/components/blog-section"
import { ArrowLeft, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { services, getServiceBySlug } from "@/lib/services-data"
import { siteUrl } from "@/lib/blog"

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  
  if (!service) {
    return { title: "Serviço não encontrado" }
  }
  
  const title = (service.seoTitle ?? service.title) + " | Viabilizze"
  const url = siteUrl + "/servicos/" + service.slug
  return {
    title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description: service.description, url, siteName: "Viabilizze", locale: "pt_BR" },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const ServiceIcon = service.icon
  const contactHref = "https://wa.me/5518997086083?text=" + encodeURIComponent("Olá! Gostaria de solicitar um orçamento para o serviço de " + service.title + ".")
  const url = siteUrl + "/servicos/" + slug
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": url + "#service", name: service.title, description: service.description, url,
        provider: { "@type": "Organization", name: "Viabilizze", url: siteUrl } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Serviços", item: siteUrl + "/#servicos" },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ] },
    ],
  }
  
  // Find next and previous services for navigation
  const currentIndex = services.findIndex(s => s.slug === slug)
  const prevService = currentIndex > 0 ? services[currentIndex - 1] : null
  const nextService = currentIndex < services.length - 1 ? services[currentIndex + 1] : null

  return (
    <main className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header sticky />
      <div className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <Link href="/#servicos" className="inline-flex gap-2 items-center text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="w-4 h-4" /> Voltar aos Serviços
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.45fr)] gap-7 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center mx-auto lg:mx-0 mb-6">
              <ServiceIcon className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-6 text-balance">
              {service.title}
            </h1>
            <p className="text-lg md:text-xl text-secondary-foreground/80 leading-relaxed">
              {service.fullDescription}
            </p>
            {service.audience && (
              <Button asChild size="lg" className="mt-7 gap-2">
                <a href={contactHref} target="_blank" rel="noopener noreferrer">Solicitar avaliação técnica <ArrowRight className="size-4" /></a>
              </Button>
            )}
          </div>
          <PagePhoto name={servicePhoto(slug)} className="mt-0 lg:h-56" />
          </div>
        </div>
      </section>

      {slug === "assessoria-regulatoria" && <RegulatoryAreas />}

      {service.audience && (
        <section className="py-10 bg-muted border-b border-border">
          <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
            <h2 className="font-bold text-2xl mb-3">Para quem é este serviço?</h2>
            <p className="text-muted-foreground leading-relaxed">{service.audience}</p>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              O que oferecemos
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {service.features.map((feature) => (
                <div 
                  key={feature}
                  className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border"
                >
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                  <span className="text-card-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-20 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12 text-center">
              Benefícios para sua <span className="text-primary">Empresa</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-5 rounded-lg bg-background border border-border"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12 text-center">
              Nossa <span className="text-primary">Metodologia</span>
            </h2>
            <div className="space-y-6">
              {service.process.map((step, index) => (
                <div 
                  key={index}
                  className="flex gap-4 md:gap-6 p-6 rounded-lg bg-card border border-border"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground font-bold">{index + 1}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-1">
                      {step.step}
                    </h3>
                    <p className="text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {service.faq && (
        <section className="py-12 lg:py-16 bg-muted">
          <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Perguntas frequentes</h2>
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {service.faq.map(item => (
                <details key={item.question} className="px-5 py-4">
                  <summary className="cursor-pointer font-semibold">{item.question}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
            {service.references && <div className="mt-6 text-sm">
              <h3 className="font-semibold mb-2">Referências oficiais</h3>
              <ul className="space-y-2">{service.references.map(ref => <li key={ref.href}><a className="text-primary hover:underline" href={ref.href} target="_blank" rel="noopener noreferrer">{ref.label}</a></li>)}</ul>
            </div>}
          </div>
        </section>
      )}
      {service.related && (
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
            <h2 className="text-2xl font-bold mb-5">Serviços complementares</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.related.map(item => <Link key={item.href} href={item.href} className="flex items-center justify-between gap-3 border border-border rounded-lg p-4 hover:border-primary hover:text-primary font-semibold">{item.label}<ArrowRight className="size-4 shrink-0" /></Link>)}
            </div>
          </div>
        </section>
      )}

      <RelatedBlogArticles serviceHref={"/servicos/" + slug} />

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
              Pronto para transformar sua indústria?
            </h2>
            <p className="text-secondary-foreground/70 mb-8">
              Entre em contato conosco e descubra como podemos ajudar sua empresa a alcançar novos patamares.
            </p>
            <Button asChild size="lg" className="gap-2">
              <a 
                href={contactHref}
                target="_blank" 
                rel="noopener noreferrer"
              >
                Solicitar Orçamento
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Navigation between services */}
      <section className="py-8 border-t border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center max-w-5xl mx-auto">
            {prevService ? (
              <Link href={`/servicos/${prevService.slug}`} className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">{prevService.menuTitle ?? prevService.title}</span>
                <span className="sm:hidden">Anterior</span>
              </Link>
            ) : (
              <div />
            )}
            
            <Link href="/#servicos" className="text-muted-foreground hover:text-primary transition-colors">
              Ver todos os serviços
            </Link>
            
            {nextService ? (
              <Link href={`/servicos/${nextService.slug}`} className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <span className="hidden sm:inline">{nextService.menuTitle ?? nextService.title}</span>
                <span className="sm:hidden">Próximo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

