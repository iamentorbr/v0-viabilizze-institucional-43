import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import globeStyles from "./hero-globe.module.css"

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90svh] flex items-center bg-secondary overflow-hidden">
      {/* Subtle desktop-only industrial photo; the existing symbol and globe remain in front. */}
      <div aria-hidden="true" data-home-hero-photo className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[62%] bg-[url('/home-photos/industria.webp')] bg-cover bg-center opacity-[.13] [mask-image:linear-gradient(to_right,transparent,black_42%,black_80%,transparent)]" />
      {/* Background Pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 lg:px-8 pt-28 pb-20 lg:pt-24 lg:pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary">+10 anos de experiência</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground leading-tight mb-6">
              <span className="text-balance">Da viabilidade do negócio à </span><span className="text-primary">conformidade industrial.</span>
            </h1>

            <p className="text-lg md:text-xl text-secondary-foreground/80 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Assessoria industrial e regulatória especializada em alimentos e bebidas. Integramos legalização, importação, desenvolvimento de produtos, implantação, produção e adequação técnica para acompanhar sua empresa em cada etapa.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/#servicos">
                  Conheça Nossos Serviços
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent text-secondary-foreground border-secondary-foreground/40 hover:bg-secondary-foreground/10 hover:text-secondary-foreground">
                <Link href="/#gestao-integrada">Conheça nossa gestão integrada</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-9 pt-8 border-t border-secondary-foreground/20">
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-primary">+100</p>
                <p className="text-sm text-secondary-foreground/70 mt-1">Projetos Realizados</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-primary">+10</p>
                <p className="text-sm text-secondary-foreground/70 mt-1">Anos de Experiência</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-primary">98%</p>
                <p className="text-sm text-secondary-foreground/70 mt-1">Clientes Satisfeitos</p>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative isolate">
              <div className="pointer-events-none absolute inset-0 bg-primary/30 rounded-full blur-[80px] scale-110" />
              <div className="pointer-events-none absolute inset-0 bg-primary/15 rounded-full blur-[50px] scale-90" />
              <div className={globeStyles.globe} aria-hidden="true" data-hero-globe>
                <div className={globeStyles.grid}>
                  <div className={globeStyles.meridians} data-globe-motion>
                    {Array.from({ length: 6 }, (_, i) => <span key={i} className={globeStyles.meridian} />)}
                  </div>
                  {Array.from({ length: 5 }, (_, i) => <span key={i} className={globeStyles.parallel} />)}
                </div>
              </div>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icone-transparente-kmBsGL4v9zcX6PmVsbtYap3tOnHeve.png"
                alt="Viabilizze - Assessoria Industrial"
                width={400}
                height={400}
                className="relative z-10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="pointer-events-none hidden lg:block absolute bottom-5 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  )
}

