export type BlogCategory = "Importação" | "Regulatório" | "Fiscalização e qualidade" | "Desenvolvimento e negócios"

export interface ArticleSection {
  heading: string
  paragraphs: string[]
  points?: string[]
}

export interface BlogArticle {
  slug: string
  title: string
  description: string
  category: BlogCategory
  keyword: string
  intro: string
  sections: ArticleSection[]
  faq: { question: string; answer: string }[]
  sources: { name: string; url: string }[]
  services: { label: string; href: string }[]
  related: string[]
}

export const sources = {
  anvisaRegularizacao: { name: "ANVISA | Regularização de alimentos e embalagens (RDC 843/2024 e IN 281/2024)", url: "https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/alimentos/dispensa-de-registro" },
  anvisaControle: { name: "ANVISA | Controle sanitário de alimentos", url: "https://www.gov.br/anvisa/pt-br/assuntos/alimentos/controle-sanitario/" },
  anvisaImportacao: { name: "ANVISA | Informações gerais sobre importação de produtos", url: "https://www.gov.br/anvisa/pt-br/assuntos/paf/anuencia/controle-administrativo-anvisa-no-comercio-exterior/importacao-de-produtos/informacoes-gerais" },
  anvisaRotulagem: { name: "ANVISA | Rotulagem nutricional: RDC 429/2020 e IN 75/2020", url: "https://www.gov.br/anvisa/pt-br/assuntos/alimentos/rotulagem/rotulagem-nutricional/" },
  anvisaNovos: { name: "ANVISA | Novos ingredientes e alimentos", url: "https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/alimentos/novos-ingredientes-e-alimentos" },
  anvisaValidade: { name: "ANVISA | Guia 16: determinação do prazo de validade de alimentos", url: "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/anvisa-atualiza-guia-sobre-validade-de-alimentos" },
  anvisaFiscalizacao: { name: "ANVISA | Fiscalização e controle sanitário", url: "https://www.gov.br/anvisa/pt-br/assuntos/paf/fiscalizacao" },
  anvisaRecolhimento: { name: "ANVISA | RDC 655/2022: recolhimento de alimentos", url: "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/rdc-655-2022" },
  mapaEstabelecimento: { name: "MAPA | Registro de estabelecimentos de bebidas", url: "https://www.gov.br/agricultura/pt-br/assuntos/sustentabilidade/agroindustria/como-faco-o-registro-de-estabelecimentos-de-bebidas" },
  mapaProduto: { name: "Gov.br | Registro automático de bebidas, fermentados acéticos, vinhos e derivados", url: "https://www.gov.br/pt-br/servicos/obter-registro-automatico-de-bebidas-fermentados-aceticos-vinhos-e-derivados-da-uva-e-do-vinho" },
  mapaPadroes: { name: "MAPA | Produtos de origem vegetal padronizados e referências normativas", url: "https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-vegetal/registro-importacao-e-exportacao-1/registro/registro-de-estabelecimentos/padroes-aplicaveis-as-bebidas" },
  mapaImportacao: { name: "MAPA | Importação de bebidas, vinho e derivados", url: "https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-vegetal/registro-importacao-e-exportacao-1/importacao/importacao-de-bebidas-vinho-e-derivados-da-uva-e-do-vinho" },
  mapaFiscalizacao: { name: "MAPA | Perguntas frequentes: produtos de origem vegetal", url: "https://www.gov.br/agricultura/pt-br/acesso-a-informacao/perguntas-frequentes/produtos-de-origem-vegetal" },
  mapaAutocontrole: { name: "Lei 14.515/2022 | Programas de autocontrole e defesa agropecuária (texto integral)", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14515.htm" },
  siscomex: { name: "Siscomex | Tratamento administrativo na importação", url: "https://www.gov.br/siscomex/pt-br/informacoes/tratamento-administrativos/tratamento-administrativo-na-importacao" },
} as const

export const serviceLinks = {
  regulatory: { label: "Assessoria Regulatória", href: "/servicos/assessoria-regulatoria" },
  mapa: { label: "Assessoria Regulatória MAPA", href: "/servicos/assessoria-regulatoria/mapa" },
  anvisa: { label: "Assessoria Regulatória ANVISA", href: "/servicos/assessoria-regulatoria/anvisa" },
  diversos: { label: "Regulatórios Diversos e Licenciamentos", href: "/servicos/assessoria-regulatoria/diversos" },
  rotulagem: { label: "Rotulagem", href: "/servicos/rotulagem" },
  desenvolvimento: { label: "Desenvolvimento de Produtos", href: "/servicos/desenvolvimento-produtos" },
  industrial: { label: "Assessoria Industrial", href: "/servicos/assessoria-industrial" },
  qualidade: { label: "Sistemas de Qualidade e Certificações", href: "/servicos/sistema-qualidade" },
  treinamento: { label: "Treinamentos", href: "/servicos/treinamentos" },
  copacker: { label: "Co-Packer e Gestão Full-Serviço", href: "/servicos/co-packer" },
  terceirizacao: { label: "Assessoria para Terceirização", href: "/servicos/assessoria-terceirizacao" },
  viabilidade: { label: "Viabilidade de Negócio", href: "/servicos/viabilidade-de-negocio" },
  producao: { label: "Gestão de Produção", href: "/servicos/gestao-producao" },
  importacao: { label: "Assessoria para Importação e Exportação", href: "/servicos/importacao-exportacao" },
  legalizacao: { label: "Legalização de Empresas e Indústrias", href: "/servicos/legalizacao-empresas-industrias" },
  fiscalizacoes: { label: "Assessoria para Fiscalizações", href: "/servicos/assessoria-fiscalizacoes" },
  avaliacao: { label: "Avaliação e Adequação Técnica Industrial", href: "/servicos/avaliacao-tecnica" },
} as const
