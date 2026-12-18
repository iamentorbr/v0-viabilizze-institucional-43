import Link from "next/link"
import { ArrowRight, ClipboardCheck, Factory, FileCheck } from "lucide-react"
import { regulatoryAreas, regulatoryHref } from "@/lib/regulatory-data"

const icons = { anvisa: FileCheck, mapa: Factory, diversos: ClipboardCheck }

export function RegulatoryAreas({ exclude }: { exclude?: string } = {}) {
  return (
    <section className="py-12 lg:py-16 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
            {exclude ? "Explore outras especialidades" : "Nossas áreas de atuação"}
          </h2>
          {!exclude && <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">Escolha a área de interesse para conhecer os serviços regulatórios aplicáveis à sua indústria.</p>}
          <div className={`grid gap-5 mt-8 ${exclude ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {regulatoryAreas.filter(area => area.slug !== exclude).map(area => {
              const Icon = icons[area.slug as keyof typeof icons]
              return (
                <article key={area.slug} className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{area.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">{area.description}</p>
                  <ul className="space-y-2 mb-6">
                    {area.services.slice(0, 3).map(service => (
                      <li key={service.id}><Link className="text-sm underline-offset-4 hover:underline hover:text-primary" href={regulatoryHref(area.slug, service.id)}>{service.title}</Link></li>
                    ))}
                  </ul>
                  <Link className="mt-auto flex items-center gap-2 text-sm font-semibold text-primary hover:underline" href={regulatoryHref(area.slug)}>
                    Conheça os serviços <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
