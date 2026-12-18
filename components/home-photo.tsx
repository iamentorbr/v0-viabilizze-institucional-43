import Image from "next/image"
import { cn } from "@/lib/utils"

export type HomePhotoName = "industria" | "planejamento" | "laboratorio" | "regulatorio" | "importacao" | "contato"

const servicePhotos: Record<string, HomePhotoName> = {
  "assessoria-industrial": "industria",
  "co-packer": "industria",
  "assessoria-terceirizacao": "industria",
  "viabilidade-de-negocio": "planejamento",
  "gestao-producao": "industria",
  "assessoria-regulatoria": "regulatorio",
  "importacao-exportacao": "importacao",
  "legalizacao-empresas-industrias": "planejamento",
  "assessoria-fiscalizacoes": "regulatorio",
  "rotulagem": "laboratorio",
  "desenvolvimento-produtos": "laboratorio",
  "sistema-qualidade": "regulatorio",
  "treinamentos": "contato",
  "avaliacao-tecnica": "regulatorio",
}

export function servicePhoto(slug: string): HomePhotoName {
  return servicePhotos[slug] ?? "industria"
}

export function HomePhoto({ name, className }: { name: HomePhotoName; className?: string }) {
  return (
    <span aria-hidden="true" data-home-photo={name} className={cn("relative block isolate overflow-hidden rounded-lg bg-muted pointer-events-none", className)}>
      <Image src={`/home-photos/${name}.webp`} alt="" fill unoptimized loading="lazy" decoding="async" className="object-cover saturate-[.72] contrast-[.96]" />
      <span className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-primary/10" />
    </span>
  )
}

const articlePhotos: Record<string, HomePhotoName> = {
  "carga-retida-na-alfandega-o-que-fazer": "importacao",
  "como-regularizar-industria-em-funcionamento": "industria",
  "adequacao-tecnica-industrial": "regulatorio",
  "desenvolvimento-produtos-laboratorios-terceirizados": "laboratorio",
  "como-legalizar-empresa-importadora": "planejamento",
  "licencas-para-abrir-fabrica": "contato",
  "como-identificar-cnae-industria": "planejamento",
  "licenciamento-ambiental-cetesb-industria": "industria",
  "avcb-clcb-licenciamento-industrial": "regulatorio",
  "diferenca-assessoria-consultoria-industrial": "contato",
  "certificacao-fsc-empresas": "regulatorio",
  "inmetro-importacao-produtos-regulamentados": "importacao",
  "como-importar-bebidas-para-o-brasil": "importacao",
  "como-legalizar-fabrica-de-bebidas-no-mapa": "industria",
  "fiscalizacao-mapa-anvisa-industria-alimentos-bebidas": "regulatorio",
  "desenvolvimento-de-produtos-bebidas": "laboratorio",
  "como-regularizar-alimentos-na-anvisa": "regulatorio",
  "co-packer-terceirizacao-de-bebidas": "industria",
  "registro-de-bebidas-no-mapa-sipeagro": "regulatorio",
  "importacao-de-alimentos-anvisa": "importacao",
  "mapa-ou-anvisa-qual-orgao-regula-alimentos-e-bebidas": "regulatorio",
  "rotulagem-de-alimentos-e-bebidas": "laboratorio",
  "programas-de-autocontrole-boas-praticas-industria": "regulatorio",
  "viabilidade-industria-de-bebidas": "planejamento",
}

export function articlePhoto(slug: string): HomePhotoName {
  return articlePhotos[slug] ?? "planejamento"
}

/** Decorative editorial photo, with reserved responsive space and no new assets. */
export function PagePhoto({ name, className }: { name: HomePhotoName; className?: string }) {
  return <HomePhoto name={name} className={cn("h-32 sm:h-40 lg:h-48 w-full max-w-lg mx-auto mt-7 rounded-xl", className)} />
}
