export const regulatoryBase = "/servicos/assessoria-regulatoria"

export interface RegulatoryService {
  id: string
  title: string
  description: string
}

interface RegulatoryArea {
  slug: string
  label: string
  title: string
  description: string
  audience: string
  services: RegulatoryService[]
  benefits: string[]
  faq: { question: string; answer: string }[]
}

export const regulatoryAreas: RegulatoryArea[] = [
  {
    slug: "anvisa",
    label: "ANVISA",
    title: "Assessoria Regulatória ANVISA",
    description: "Apoio técnico à indústria de alimentos e bebidas para avaliar o enquadramento sanitário de suas atividades e produtos, organizar a documentação e planejar a adequação aos requisitos aplicáveis.",
    audience: "Indústrias de alimentos e bebidas, marcas em desenvolvimento e empresas que pretendem lançar, reformular ou regularizar produtos sujeitos à vigilância sanitária.",
    services: [
      { id: "estabelecimentos", title: "Regularização de estabelecimentos", description: "Orientação para identificar os requisitos sanitários aplicáveis à atividade e organizar a documentação do estabelecimento." },
      { id: "produtos", title: "Regularização de alimentos e produtos", description: "Avaliação da modalidade de regularização aplicável a cada categoria de produto e apoio na preparação das informações necessárias." },
      { id: "enquadramento", title: "Enquadramento e classificação regulatória", description: "Análise das características, composição e finalidade do produto para identificar seu enquadramento regulatório." },
      { id: "rotulagem", title: "Adequação de rotulagem e alegações", description: "Revisão técnica de informações de rótulos e alegações considerando a categoria do produto." },
      { id: "boas-praticas", title: "Boas Práticas de Fabricação", description: "Avaliação de procedimentos, documentação e oportunidades de adequação das práticas de fabricação." },
      { id: "conformidade", title: "Análise de conformidade sanitária", description: "Diagnóstico de requisitos aplicáveis e identificação de possíveis pendências e prioridades de adequação." },
      { id: "acompanhamento", title: "Acompanhamento de processos regulatórios", description: "Apoio na organização das etapas, documentos e demandas de processos perante a autoridade competente." },
    ],
    benefits: ["Maior clareza sobre o caminho regulatório do produto", "Organização da documentação técnica", "Identificação antecipada de riscos e pendências"],
    faq: [
      { question: "Todo alimento precisa de registro na ANVISA?", answer: "A forma de regularização depende da categoria e das características do produto. O diagnóstico identifica a modalidade aplicável e os requisitos correspondentes." },
      { question: "A Viabilizze apoia empresas que ainda estão desenvolvendo o produto?", answer: "Sim. O enquadramento e a revisão dos requisitos podem integrar o planejamento antes do lançamento, com escopo definido na avaliação técnica." },
    ],
  },
  {
    slug: "mapa",
    label: "MAPA",
    title: "Assessoria Regulatória MAPA",
    description: "Suporte técnico para a organização e regularização de operações e produtos sujeitos às competências do Ministério da Agricultura e Pecuária, com foco na realidade da indústria de bebidas.",
    audience: "Fabricantes de bebidas, empreendedores industriais, empresas que trabalham com produção terceirizada e negócios do setor alimentício sujeitos à competência do MAPA.",
    services: [
      { id: "estabelecimentos", title: "Registro de estabelecimentos", description: "Orientação sobre os requisitos e organização dos documentos necessários ao processo de regularização do estabelecimento, quando aplicável." },
      { id: "produtos", title: "Registro e regularização de produtos", description: "Apoio na análise do produto e na elaboração das informações técnicas pertinentes ao processo de regularização." },
      { id: "bebidas", title: "Regularização de bebidas", description: "Avaliação do enquadramento de bebidas alcoólicas e não alcoólicas e planejamento das etapas regulatórias pertinentes." },
      { id: "alteracoes", title: "Alterações cadastrais e de registros", description: "Apoio na identificação e organização de atualizações relacionadas ao estabelecimento ou ao produto." },
      { id: "autocontrole", title: "Programas de autocontrole", description: "Orientação para estruturar procedimentos, controles, registros e evidências conforme as necessidades da operação." },
      { id: "processos", title: "Adequação de processos industriais", description: "Avaliação técnica de processos produtivos e identificação de oportunidades de adequação regulatória." },
      { id: "fiscalizacoes", title: "Preparação para auditorias e fiscalizações", description: "Revisão de documentação, rotinas e pendências para apoiar a preparação da empresa." },
    ],
    benefits: ["Planejamento da regularização desde a concepção do projeto", "Maior controle sobre documentos e etapas", "Preparação técnica para demandas de fiscalização"],
    faq: [
      { question: "Toda bebida está sujeita aos mesmos requisitos?", answer: "Não. A análise considera a classificação, a composição, a atividade do estabelecimento e a legislação pertinente ao produto." },
      { question: "É possível avaliar a regularização antes de contratar um co-packer?", answer: "Sim. A avaliação prévia pode ajudar a identificar responsabilidades, documentação e requisitos relevantes para a operação terceirizada." },
    ],
  },
  {
    slug: "diversos",
    label: "Regulatórios Diversos",
    title: "Regulatórios Diversos e Licenciamentos",
    description: "Apoio na identificação e organização de licenças, autorizações e obrigações documentais necessárias à operação industrial, conforme a atividade e a localização do estabelecimento.",
    audience: "Empresas em implantação, indústrias em expansão e negócios que precisam revisar suas licenças, documentos e condições de regularidade.",
    services: [
      { id: "sanitario", title: "Licenciamento sanitário", description: "Orientação sobre a documentação e as etapas de licenciamento perante a autoridade sanitária competente." },
      { id: "ambiental", title: "Licenciamento ambiental (CETESB e demais órgãos)", description: "Mapeamento de requisitos e acompanhamento documental do licenciamento ambiental, inclusive perante a CETESB em São Paulo quando pertinente, com encaminhamento a profissionais habilitados quando necessário." },
      { id: "municipais-estaduais", title: "Licenças estaduais e municipais", description: "Mapeamento de exigências locais, alvarás e licenças de funcionamento pertinentes à atividade industrial, com apoio na organização das providências." },
      { id: "diagnostico", title: "Diagnóstico de regularidade industrial", description: "Levantamento de licenças, documentação, pendências e prioridades de adequação." },
      { id: "documentos", title: "Gestão de documentos e licenças", description: "Organização de documentos, registros, responsáveis e prazos relevantes à rotina regulatória." },
      { id: "fiscalizacoes", title: "Suporte em fiscalizações", description: "Apoio na preparação da documentação e na organização de planos de ação relacionados a exigências dos órgãos competentes." },
      { id: "cnae", title: "Análise técnica de CNAE", description: "Verificação da compatibilidade dos códigos de atividade com a operação prevista ou existente, em conjunto com a validação do contador responsável." },
      { id: "avcb-clcb", title: "AVCB e CLCB", description: "Apoio documental e acompanhamento de demandas relacionadas ao Corpo de Bombeiros, em parceria com profissionais habilitados para projetos, laudos e assinaturas." },
      { id: "inmetro", title: "INMETRO e avaliação da conformidade", description: "Avaliação preliminar dos requisitos aplicáveis a produtos regulamentados, incluindo importações, com encaminhamento às entidades e profissionais competentes." },
      { id: "renovacoes", title: "Vencimentos e renovações", description: "Apoio no controle de prazos e no planejamento de atualizações ou renovações aplicáveis." },
    ],
    benefits: ["Visibilidade sobre licenças e pendências", "Planejamento de adequações e renovações", "Organização das responsabilidades documentais"],
    faq: [
      { question: "As licenças são iguais em todos os municípios?", answer: "Os requisitos podem variar de acordo com a atividade, o endereço e as autoridades competentes. Por isso, o escopo é definido após o levantamento inicial." },
      { question: "Posso solicitar uma avaliação de todas as licenças da empresa?", answer: "Sim. O diagnóstico pode reunir as licenças e os documentos pertinentes à operação e indicar as próximas etapas de adequação." },
    ],
  },
]

export function regulatoryHref(slug: string, id?: string) {
  return regulatoryBase + "/" + slug + (id ? "#" + id : "")
}

export function regulatoryWhatsApp(area: string, service?: string) {
  const subject = service ? area + " | " + service : area
  return "https://wa.me/5518997086083?text=" + encodeURIComponent("Olá! Gostaria de solicitar uma avaliação regulatória sobre " + subject + ".")
}
