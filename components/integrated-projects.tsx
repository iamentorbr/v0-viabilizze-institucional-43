import Link from "next/link"
import { HomePhoto, servicePhoto } from "@/components/home-photo"
import { ArrowRight, ChartNoAxesCombined, Building2, FileCheck2, Lightbulb, Tag, Factory, ShieldCheck, TrendingUp } from "lucide-react"

const stages = [
  { icon: ChartNoAxesCombined, title: "Viabilidade e planejamento", description: "Avaliação da oportunidade, mercado, custos e capacidade operacional.", href: "/servicos/viabilidade-de-negocio" },
  { icon: Building2, title: "Estruturação empresarial", description: "Definição do caminho industrial, atividades, requisitos e parceiros técnicos.", href: "/servicos/legalizacao-empresas-industrias" },
  { icon: FileCheck2, title: "Legalização e licenciamento", description: "Mapeamento de licenças, autorizações e exigências regulatórias aplicáveis.", href: "/servicos/assessoria-regulatoria" },
  { icon: Lightbulb, title: "Desenvolvimento de produtos", description: "Formulação, homologação de fornecedores e validação técnica do produto.", href: "/servicos/desenvolvimento-produtos" },
  { icon: Tag, title: "Regularização e rotulagem", description: "Adequação das informações técnicas e rótulos ao mercado de destino.", href: "/servicos/rotulagem" },
  { icon: Factory, title: "Produção própria ou terceirizada", description: "Estruturação da operação, conexão com co-packers e acompanhamento produtivo.", href: "/servicos/co-packer" },
  { icon: ShieldCheck, title: "Qualidade e certificações", description: "Implantação de controles, preparação para auditorias e melhoria da conformidade.", href: "/servicos/sistema-qualidade" },
  { icon: TrendingUp, title: "Acompanhamento e expansão", description: "Adequações contínuas, indicadores e suporte técnico para novos projetos.", href: "/servicos/avaliacao-tecnica" },
]

const contactHref = "https://wa.me/5518997086083?text=" + encodeURIComponent("Olá! Gostaria de conversar sobre a gestão integrada do meu projeto industrial.")

export function IntegratedProjects() {
  return (
    <section id="gestao-integrada" aria-labelledby="integrated-title" className="scroll-mt-24 bg-muted py-16 lg:py-24 border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end mb-10">
          <div>
            <h2 id="integrated-title" className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance mb-4">Gestão integrada de <span className="text-primary">projetos industriais</span></h2>
            <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl">Da estruturação da empresa à chegada do produto ao mercado, conectamos decisões estratégicas, requisitos técnicos e execução industrial em um plano de trabalho coordenado.</p>
          </div>
          <div className="border-l-2 border-primary pl-5">
            <p className="font-semibold text-foreground mb-2">Cada projeto tem seu próprio ponto de partida.</p>
            <p className="text-sm leading-relaxed text-muted-foreground">Contrate a gestão integrada ou o apoio necessário para a fase em que sua empresa se encontra. As etapas são ajustadas às necessidades, ao produto e ao escopo definido.</p>
          </div>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stages.map((stage, i) => (
            <li key={stage.title} className="min-w-0">
              <Link href={stage.href} className="group flex flex-col h-full rounded-xl border border-border bg-card p-5 sm:p-6 hover:border-primary transition-colors focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><stage.icon className="size-6" aria-hidden="true" /></span>
                  <span className="text-sm font-bold text-muted-foreground tabular-nums mr-auto">Etapa {i + 1}</span>
                  <HomePhoto name={servicePhoto(stage.href.split("/").pop()!)} className="w-20 h-12 shrink-0 xl:w-16 2xl:w-20" />
                </div>
                <h3 className="text-lg font-bold leading-snug mb-2 group-hover:text-primary">{stage.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground mb-4">{stage.description}</p>
                <span className="mt-auto flex items-center gap-2 text-sm font-semibold text-primary">Conhecer serviço <ArrowRight className="size-4" aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-xl bg-secondary px-6 py-6 sm:px-8 text-secondary-foreground">
          <div>
            <p className="font-bold text-xl mb-1">Qual é o próximo passo do seu projeto?</p>
            <p className="text-sm text-secondary-foreground/80">Converse com nossa equipe para definir prioridades e etapas.</p>
          </div>
          <a href={contactHref} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 rounded-lg px-5 py-3 bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 shrink-0">Converse com a Viabilizze <ArrowRight className="size-4" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
