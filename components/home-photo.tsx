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
