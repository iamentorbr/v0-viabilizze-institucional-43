import { 
  Factory,
  Ship,
  Building2,
  ShieldAlert,
  FileCheck, 
  Tag, 
  Lightbulb, 
  Shield, 
  GraduationCap, 
  ClipboardCheck,
  Handshake,
  Briefcase,
  ChartNoAxesCombined,
  LucideIcon
} from "lucide-react"

export interface Service {
  slug: string
  icon: LucideIcon
  title: string
  description: string
  features: string[]
  fullDescription: string
  benefits: string[]
  process: { step: string; description: string }[]
  menuTitle?: string
  seoTitle?: string
  audience?: string
  faq?: { question: string; answer: string }[]
  related?: { label: string; href: string }[]
  references?: { label: string; href: string }[]
}

export const services: Service[] = [
  {
    slug: "assessoria-industrial",
    icon: Briefcase,
    title: "Assessoria Industrial",
    description: "Consultoria abrangente para resolver desafios técnicos e operacionais da sua indústria, com soluções personalizadas para cada necessidade.",
    features: ["Diagnóstico operacional", "Planos de ação", "Acompanhamento contínuo"],
    fullDescription: "A Assessoria Industrial da Viabilizze oferece suporte técnico especializado para indústrias de bebidas de todos os portes. Nossa equipe atua como uma extensão do seu time, identificando oportunidades de melhoria, resolvendo problemas técnicos e implementando soluções que aumentam a eficiência e competitividade do seu negócio.",
    benefits: [
      "Acesso a expertise técnica especializada",
      "Soluções customizadas para sua realidade",
      "Aumento da eficiência operacional",
      "Redução de perdas e desperdícios",
      "Metodologia Exclusiva para Mitigação de Problemas",
      "Suporte técnico contínuo"
    ],
    process: [
      { step: "Diagnóstico Inicial", description: "Avaliação completa da situação atual da empresa" },
      { step: "Identificação de Oportunidades", description: "Mapeamento de pontos de melhoria e priorização" },
      { step: "Plano de Ação", description: "Elaboração de estratégias e cronograma de implementação" },
      { step: "Implementação", description: "Execução das melhorias com acompanhamento técnico" },
      { step: "Monitoramento", description: "Avaliação de resultados e ajustes necessários" }
    ]
  },
  {
    slug: "co-packer",
    icon: Factory,
    title: "Co-Packer: Conexão com os Melhores Co-Packers Nacionais e Gestão Full-Serviço",
    description: "Representamos os melhores co-packers nacionais e conectamos a sua empresa ao parceiro certo, com gestão full-serviço da produção de bebidas.",
    features: ["Representação de co-packers nacionais", "Conexão com a empresa produtora", "Gestão full-serviço da produção"],
    fullDescription: "Contato e Representação dos melhores co-packers nacionais e Gestão Full-Serviço para Produção de Bebidas. A Viabilizze é a representante de co-packers nacionais e faz a conexão entre a sua empresa e o parceiro de produção mais adequado ao seu produto. Acompanhamos o processo da primeira conversa à produção, com gestão full-serviço, para você lançar e escalar sem montar fábrica.",
    benefits: [
      "Acesso direto aos co-packers que representamos, sem busca às cegas",
      "Conexão com o parceiro mais adequado ao seu produto e volume",
      "Produção sem investimento em fábrica e equipamentos",
      "Um único ponto de contato para o processo, do primeiro contato à produção",
      "Conformidade regulatória e padrão de qualidade acompanhados",
      "Mais tempo para a sua marca focar em vendas e mercado"
    ],
    process: [
      { step: "Briefing do Produto", description: "Entendemos o seu produto, o volume desejado, o posicionamento e as metas da sua marca" },
      { step: "Conexão com o Co-Packer", description: "Indicamos e apresentamos o co-packer, dentre os que representamos, mais adequado ao seu projeto" },
      { step: "Alinhamento e Contratação", description: "Intermediamos as condições técnicas e comerciais entre a sua empresa e o co-packer" },
      { step: "Gestão Full-Serviço da Produção", description: "Coordenamos desenvolvimento, insumos, produção e controle de qualidade de ponta a ponta" },
      { step: "Acompanhamento Contínuo", description: "Monitoramos resultados, qualidade e prazos para sustentar o crescimento" }
    ]
  },
  {
    slug: "assessoria-terceirizacao",
    icon: Handshake,
    title: "Assessoria para Terceirização",
    description: "Suporte completo na busca e qualificação de parceiros para terceirização de produção, garantindo qualidade e conformidade em toda a cadeia produtiva.",
    features: ["Qualificação de fornecedores", "Auditorias técnicas", "Gestão de contratos"],
    fullDescription: "Nossa assessoria para terceirização oferece suporte estratégico completo para empresas que buscam parceiros confiáveis para produção. Atuamos na Gestão de Produção, Gestão de Estoque e Acompanhamento de Processo, realizando todo o ciclo de prospecção, qualificação e monitoramento de fornecedores, garantindo que sua marca mantenha os padrões de qualidade e conformidade regulatória mesmo em produções terceirizadas.",
    benefits: [
      "Redução de custos operacionais",
      "Acesso a capacidade produtiva sem investimento em infraestrutura",
      "Garantia de qualidade e conformidade",
      "Flexibilidade para demandas sazonais",
      "Mitigação de riscos na cadeia de suprimentos",
      "Mão de Obra Especializada"
    ],
    process: [
      { step: "Análise de Necessidades", description: "Levantamento detalhado das especificações técnicas e volume de produção" },
      { step: "Prospecção de Parceiros", description: "Identificação e pré-qualificação de potenciais fornecedores" },
      { step: "Auditoria Técnica", description: "Avaliação in loco das instalações e processos dos candidatos" },
      { step: "Negociação e Contratos", description: "Suporte na elaboração de contratos e acordos de qualidade" },
      { step: "Acompanhamento Contínuo", description: "Monitoramento da qualidade e desempenho do parceiro" }
    ]
  },
  {
    slug: "viabilidade-de-negocio",
    icon: ChartNoAxesCombined,
    title: "Viabilidade de Negócio",
    description: "Análise estratégica para validar oportunidades, reduzir riscos e orientar decisões de crescimento e investimento.",
    features: ["Análise de mercado", "Cenários financeiros", "Plano de implementação"],
    fullDescription: "A Viabilidade de Negócio da Viabilizze avalia se uma oportunidade pode se transformar em um negócio sustentável e rentável. Estudamos novos empreendimentos, expansão de operações, lançamento de produtos e investimentos, conectando mercado, operação e finanças para apoiar uma decisão segura.",
    benefits: [
      "Decisões baseadas em dados e cenários",
      "Redução de riscos antes do investimento",
      "Clareza sobre mercado e posicionamento",
      "Avaliação de custos, receitas e retorno",
      "Identificação de riscos e oportunidades",
      "Plano claro para os próximos passos"
    ],
    process: [
      { step: "Entendimento da Oportunidade", description: "Levantamento dos objetivos, premissas, escopo e expectativas do negócio" },
      { step: "Análise de Mercado", description: "Avaliação de demanda, concorrência, público e posicionamento da oportunidade" },
      { step: "Estudo Operacional", description: "Definição de estrutura, recursos, processos e capacidade necessários" },
      { step: "Modelagem Econômico-Financeira", description: "Estimativa de investimentos, custos, receitas, cenários e indicadores de retorno" },
      { step: "Recomendação Estratégica", description: "Entrega de relatório conclusivo com riscos, oportunidades e plano de implementação" }
    ]
  },
  {
    slug: "gestao-producao",
    icon: Factory,
    title: "Gestão de Produção",
    description: "Otimização de processos produtivos para maximizar eficiência, reduzir custos e garantir a qualidade dos produtos finais.",
    features: ["Mapeamento de processos", "Indicadores de performance", "Melhoria contínua"],
    fullDescription: "Nossa consultoria em Gestão de Produção transforma a operação da sua indústria através de metodologias comprovadas de otimização. Trabalhamos desde o mapeamento detalhado dos processos até a implementação de indicadores de performance e programas de melhoria contínua, garantindo resultados sustentáveis.",
    benefits: [
      "Aumento da produtividade",
      "Redução de custos de produção",
      "Melhoria da qualidade dos produtos",
      "Diminuição de retrabalhos e perdas",
      "Maior previsibilidade operacional"
    ],
    process: [
      { step: "Mapeamento de Processos", description: "Documentação detalhada de todas as etapas produtivas" },
      { step: "Análise de Gargalos", description: "Identificação de pontos de restrição e ineficiências" },
      { step: "Definição de KPIs", description: "Estabelecimento de indicadores de desempenho relevantes" },
      { step: "Implementação de Melhorias", description: "Execução de ações corretivas e preventivas" },
      { step: "Ciclo de Melhoria Contínua", description: "Estabelecimento de rotinas de análise e aprimoramento" }
    ]
  },
  {
    slug: "assessoria-regulatoria",
    icon: FileCheck,
    title: "Assessoria Regulatória",
    description: "Apoio especializado para a regularização de produtos, estabelecimentos e operações industriais, de acordo com os requisitos aplicáveis.",
    features: ["ANVISA", "MAPA", "Regulatórios Diversos"],
    related: [{ label: "Legalização de Empresas e Indústrias", href: "/servicos/legalizacao-empresas-industrias" }, { label: "Importação e Exportação", href: "/servicos/importacao-exportacao" }, { label: "Assessoria para Fiscalizações", href: "/servicos/assessoria-fiscalizacoes" }],
    fullDescription: "A Assessoria Regulatória da Viabilizze apoia indústrias de alimentos e bebidas no planejamento e acompanhamento de sua regularização. Atuamos em demandas relacionadas à ANVISA, MAPA e órgãos estaduais e municipais, conforme os requisitos aplicáveis aos produtos, processos e instalações.",
    benefits: [
      "Apoio à conformidade legal",
      "Redução de riscos de penalidades",
      "Agilidade em processos de legalização industrial",
      "Agilidade em processos de legalização de produtos",
      "Atualização constante sobre mudanças regulatórias",
      "Preparação para fiscalizações"
    ],
    process: [
      { step: "Levantamento Regulatório", description: "Identificação de todas as normas aplicáveis ao seu negócio" },
      { step: "Análise de Conformidade", description: "Verificação do atendimento aos requisitos legais" },
      { step: "Plano de Adequação", description: "Definição de ações para correção de não conformidades" },
      { step: "Documentação", description: "Elaboração e organização de documentos exigidos" },
      { step: "Acompanhamento", description: "Suporte em fiscalizações e atualizações normativas" }
    ]
  },
  {
    slug: "importacao-exportacao",
    icon: Ship,
    title: "Assessoria Regulatória para Importação e Exportação",
    menuTitle: "Importação e Exportação",
    seoTitle: "Assessoria Regulatória para Importação e Exportação",
    description: "Regularização de importadores e produtos, análise documental, adequação de rotulagem e suporte técnico para operações de comércio exterior.",
    fullDescription: "Importe e exporte com planejamento regulatório. A Viabilizze apoia empresas na avaliação das exigências aplicáveis à entrada e saída de produtos, com especialização em alimentos e bebidas. Analisamos a regularidade do estabelecimento, a categoria e composição do produto, os documentos e o rótulo antes do embarque ou diante de pendências. Quando necessário, articulamos a atuação de parceiros de comércio exterior e profissionais habilitados.",
    audience: "Importadores, exportadores, distribuidores, fabricantes estrangeiros que pretendem comercializar no Brasil e indústrias brasileiras que buscam novos mercados. A avaliação de outras categorias, inclusive produtos sujeitos ao INMETRO, depende do escopo e da competência técnica necessária.",
    features: ["Regularização de empresas importadoras", "Importação de alimentos e bebidas", "Enquadramento ANVISA e MAPA", "Análise documental pré-embarque", "Rotulagem para importação e exportação", "Suporte técnico para cargas retidas", "Avaliação de conformidade INMETRO quando aplicável", "Integração com parceiros de comércio exterior"],
    benefits: ["Identificação antecipada de pendências", "Menor exposição a retrabalho e atrasos", "Clareza sobre as responsabilidades de cada etapa", "Documentação técnica organizada", "Planejamento integrado à viabilidade da operação", "Acompanhamento de demandas regulatórias"],
    process: [
      { step: "Diagnóstico da operação", description: "Identificação do produto, origem, destino, finalidade comercial, situação do importador e estágio da operação." },
      { step: "Enquadramento regulatório", description: "Mapeamento do órgão competente e das exigências pertinentes ao produto e ao estabelecimento." },
      { step: "Revisão técnica e documental", description: "Avaliação de fichas técnicas, composição, certificados, rótulos e documentos disponíveis, conforme o caso." },
      { step: "Plano de regularização", description: "Priorização de pendências, ajustes e encaminhamentos com a equipe de comércio exterior." },
      { step: "Acompanhamento", description: "Suporte técnico a exigências e documentos durante o processo, sem substituir o despacho aduaneiro ou garantir a liberação da carga." }
    ],
    faq: [
      { question: "A Viabilizze pode ajudar antes do primeiro embarque?", answer: "Sim. A análise prévia permite identificar documentos, adequações de produto, rotulagem e requisitos do importador antes da negociação e do envio." },
      { question: "Minha mercadoria está retida. Vocês podem ajudar?", answer: "Podemos avaliar tecnicamente os apontamentos e organizar as providências dentro do escopo contratado, em articulação com os responsáveis aduaneiros e jurídicos, quando necessário. A decisão de liberação cabe à autoridade competente." },
      { question: "Qual órgão regula meu produto importado?", answer: "Depende da categoria, finalidade e características do produto. A avaliação verifica as exigências aplicáveis, incluindo ANVISA, MAPA ou INMETRO quando pertinente." }
    ],
    related: [{ label: "Assessoria Regulatória ANVISA", href: "/servicos/assessoria-regulatoria/anvisa" }, { label: "Assessoria Regulatória MAPA", href: "/servicos/assessoria-regulatoria/mapa" }, { label: "Legalização de Empresas e Indústrias", href: "/servicos/legalizacao-empresas-industrias" }],
    references: [{ label: "MAPA: importação de bebidas", href: "https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-vegetal/registro-importacao-e-exportacao-1/importacao/importacao-de-bebidas-vinho-e-derivados-da-uva-e-do-vinho" }, { label: "INMETRO: anuência para importação", href: "https://www.gov.br/inmetro/pt-br/assuntos/regulamentacao/anuencia-para-importacao/formas-de-verificar-se-a-mercadoria-requer-anuencia-do-inmetro" }]
  },
  {
    slug: "legalizacao-empresas-industrias",
    icon: Building2,
    title: "Legalização e Regularização de Empresas e Indústrias",
    menuTitle: "Legalização de Empresas e Indústrias",
    seoTitle: "Legalização de Empresas e Indústrias",
    description: "Diagnóstico de regularidade, análise técnica de CNAE, licenças, alvarás e documentação para implantação ou regularização de operações industriais.",
    fullDescription: "A Viabilizze auxilia empresas em implantação, expansão ou funcionamento a estruturar sua regularização. A partir das atividades previstas ou realizadas, avaliamos os documentos existentes, identificamos licenças e autorizações pertinentes e organizamos um plano de adequação. O trabalho integra requisitos municipais, estaduais, sanitários, ambientais e regulatórios, com acompanhamento documental e parceiros habilitados quando necessário.",
    audience: "Empreendedores que pretendem abrir uma indústria, empresas que precisam revisar ou renovar licenças, importadores e negócios em expansão ou mudança de endereço, processo ou atividade.",
    features: ["Análise de regularidade empresarial", "Compatibilidade técnica de CNAE com a atividade", "Licenças e alvarás municipais", "Licenciamento sanitário", "Acompanhamento de licenciamento ambiental e CETESB", "Suporte documental para AVCB e CLCB", "Regularização de estabelecimentos ANVISA e MAPA", "Controle de vencimentos e renovações", "Articulação com parceiros técnicos habilitados"],
    benefits: ["Visão consolidada da regularidade da empresa", "Priorização de pendências e investimentos", "Planejamento da implantação ou expansão", "Organização de responsabilidades e prazos", "Redução de riscos documentais e operacionais", "Acompanhamento das etapas contratadas"],
    process: [
      { step: "Levantamento empresarial", description: "Identificação de atividades, endereço, instalações e documentos disponíveis." },
      { step: "Diagnóstico documental", description: "Avaliação de licenças, cadastros e compatibilidade técnica das atividades; indicações de CNAE são validadas com o contador." },
      { step: "Matriz de requisitos", description: "Identificação das autorizações pertinentes e das dependências entre etapas, conforme atividade e localização." },
      { step: "Adequação e encaminhamento", description: "Organização documental e apoio em solicitações, com profissionais habilitados nas atribuições específicas." },
      { step: "Acompanhamento e renovação", description: "Monitoramento de pendências, prazos e providências acordadas." }
    ],
    faq: [
      { question: "A Viabilizze atende empresas que já estão funcionando?", answer: "Sim. Podemos analisar os documentos existentes e identificar prioridades de regularização, sem presumir que todas as empresas tenham as mesmas obrigações." },
      { question: "Vocês fazem a análise de CNAE?", answer: "Avaliamos a compatibilidade técnica da atividade com os códigos cadastrados ou pretendidos. A definição cadastral e tributária deve ser validada pelo contador responsável." },
      { question: "Vocês emitem licenças e assinam projetos de engenharia?", answer: "Apoiamos a documentação e o acompanhamento. A emissão compete ao órgão competente; projetos, laudos e assinaturas sujeitos a habilitação são encaminhados a profissionais parceiros." }
    ],
    related: [{ label: "Regulatórios Diversos e Licenciamentos", href: "/servicos/assessoria-regulatoria/diversos" }, { label: "Avaliação e Adequação Técnica", href: "/servicos/avaliacao-tecnica" }, { label: "Assessoria Regulatória", href: "/servicos/assessoria-regulatoria" }]
  },
  {
    slug: "assessoria-fiscalizacoes",
    icon: ShieldAlert,
    title: "Assessoria Técnica para Fiscalizações e Adequações Regulatórias",
    menuTitle: "Assessoria para Fiscalizações",
    seoTitle: "Assessoria Técnica para Fiscalizações Industriais",
    description: "Preparação preventiva para fiscalizações, revisão de documentos e controles, suporte técnico diante de notificações e plano de adequação.",
    fullDescription: "A Viabilizze apoia indústrias na preparação para fiscalizações e no tratamento técnico de pendências apontadas por órgãos competentes. Integramos análise documental, avaliação de processos e organização de evidências para identificar não conformidades e estruturar ações corretivas e preventivas. O acompanhamento técnico pode incluir a preparação para inspeções sanitárias, MAPA e demais órgãos pertinentes à operação.",
    audience: "Indústrias que desejam prevenir irregularidades, preparar-se para inspeções e auditorias ou organizar respostas técnicas a notificações, autos e exigências regulatórias.",
    features: ["Diagnóstico preventivo de conformidade", "Revisão de licenças, manuais, POPs e registros", "Auditorias internas e verificação de controles", "Preparação técnica para fiscalizações MAPA e ANVISA", "Análise técnica de apontamentos e notificações", "Planos de ação corretiva e preventiva", "Acompanhamento de exigências e evidências", "Verificação da eficácia das adequações"],
    benefits: ["Identificação de riscos antes de inspeções", "Clareza sobre pendências e ações prioritárias", "Organização de evidências de conformidade", "Fortalecimento dos controles internos", "Prevenção de recorrências", "Suporte técnico às equipes responsáveis"],
    process: [
      { step: "Triagem da demanda", description: "Entendimento do contexto, órgão responsável, documentos, apontamentos e prazos informados." },
      { step: "Avaliação técnica", description: "Revisão das rotinas, registros, requisitos aplicáveis e evidências disponíveis." },
      { step: "Plano de adequação", description: "Estruturação de ações, responsáveis, prazos e evidências para tratar as pendências." },
      { step: "Acompanhamento", description: "Apoio técnico à implementação e à organização da documentação pertinente." },
      { step: "Verificação preventiva", description: "Avaliação das ações realizadas e oportunidades de prevenir novas não conformidades." }
    ],
    faq: [
      { question: "Posso solicitar assessoria antes de receber uma fiscalização?", answer: "Sim. A preparação preventiva permite avaliar a situação existente e priorizar adequações a partir da realidade da indústria." },
      { question: "A Viabilizze presta defesa jurídica contra autos de infração?", answer: "O serviço é técnico: análise de apontamentos, evidências e planos de ação. Defesas jurídicas e medidas processuais devem ser conduzidas por profissionais habilitados." },
      { question: "O acompanhamento garante a aprovação na fiscalização?", answer: "Não. A decisão é da autoridade competente. Nosso trabalho busca melhorar a preparação, a organização documental e a conformidade dentro do escopo contratado." }
    ],
    related: [{ label: "Avaliação e Adequação Técnica", href: "/servicos/avaliacao-tecnica" }, { label: "Sistemas de Qualidade e Certificações", href: "/servicos/sistema-qualidade" }, { label: "Assessoria Regulatória", href: "/servicos/assessoria-regulatoria" }]
  },
  {
    slug: "rotulagem",
    icon: Tag,
    title: "Rotulagem",
    description: "Desenvolvimento de rótulos em conformidade com a legislação brasileira, incluindo informações nutricionais e alegações.",
    features: ["Tabela nutricional", "Alegações", "Design regulatório"],
    fullDescription: "Nosso serviço de Rotulagem garante que seus produtos cheguem ao mercado com rótulos completos, corretos e em total conformidade com a legislação brasileira. Desenvolvemos desde a tabela nutricional até a adequação de alegações, lista de ingredientes e informações obrigatórias, seguindo as normas da ANVISA.",
    benefits: [
      "Conformidade com RDC 429 e IN 75",
      "Rótulos atrativos e informativos",
      "Redução de riscos de recalls",
      "Alegações nutricionais validadas",
      "Suporte para novos lançamentos"
    ],
    process: [
      { step: "Análise do Produto", description: "Levantamento de ingredientes, processos e características" },
      { step: "Cálculo Nutricional", description: "Elaboração da tabela de informação nutricional" },
      { step: "Adequação de Textos", description: "Revisão de alegações, ingredientes e informações legais" },
      { step: "Layout Regulatório", description: "Orientação sobre disposição e formatação obrigatórias" },
      { step: "Validação Final", description: "Conferência completa antes da impressão" }
    ]
  },
  {
    slug: "desenvolvimento-produtos",
    icon: Lightbulb,
    title: "Desenvolvimento de Produtos",
    description: "Do conceito à prateleira, acompanhamos todo o processo de desenvolvimento de novos produtos alimentícios.",
    features: ["Homologação de Fornecedor", "Formulação", "Testes sensoriais"],
    fullDescription: "O serviço de Desenvolvimento de Produtos da Viabilizze transforma suas ideias em produtos prontos para o mercado. Nossa equipe acompanha todo o ciclo de desenvolvimento, desde a concepção da formulação até o scale-up industrial, garantindo viabilidade técnica, econômica e regulatória.",
    benefits: [
      "Homologação de Fornecedor",
      "Inovação orientada pelo mercado",
      "Formulações otimizadas",
      "Redução do tempo de Lançamento",
      "Viabilidade técnica e econômica",
      "Suporte completo até o lançamento"
    ],
    process: [
      { step: "Briefing", description: "Definição do conceito, público-alvo e requisitos do produto" },
      { step: "Homologação de Fornecedor", description: "Qualificação e aprovação de fornecedores para produção" },
      { step: "Formulação", description: "Desenvolvimento e ajustes da receita em escala laboratorial" },
      { step: "Testes Sensoriais", description: "Avaliação de sabor, textura, aparência e aceitação" },
      { step: "Lançamento", description: "Suporte técnico para produção comercial" }
    ]
  },
  {
    slug: "sistema-qualidade",
    icon: Shield,
    title: "Sistemas de Qualidade e Certificações",
    seoTitle: "Sistemas de Qualidade e Certificações Industriais",
    description: "Implementação de sistemas de gestão da qualidade e segurança de bebidas conforme padrões internacionais.",
    features: ["Boas Práticas de Fabricação (BPF)", "APPCC / HACCP", "ISO 22000", "FSSC 22000", "IFS", "FSC (quando aplicável)", "Programas de autocontrole", "Auditorias internas e preparação para certificação"],
    fullDescription: "Apoiamos a implementação e melhoria de sistemas de gestão da qualidade e segurança de alimentos e bebidas, desde as Boas Práticas de Fabricação e APPCC até a preparação para auditorias de certificação ISO 22000, FSSC 22000 e IFS. Também avaliamos demandas de FSC relacionadas ao escopo da empresa e articulamos apoio especializado quando necessário. A concessão de certificados é de responsabilidade dos organismos certificadores competentes.",
    benefits: [
      "Fortalecimento da segurança de alimentos e bebidas",
      "Qualidade de Processos",
      "Acesso a novos mercados e clientes",
      "Melhoria da gestão operacional",
      "Reconhecimento internacional",
      "Redução de riscos e recalls"
    ],
    process: [
      { step: "Diagnóstico Inicial", description: "Avaliação do nível de maturidade atual do sistema" },
      { step: "Planejamento", description: "Definição do escopo e cronograma de implementação" },
      { step: "Documentação", description: "Elaboração de manuais, procedimentos e registros" },
      { step: "Implementação", description: "Execução das práticas e treinamento das equipes" },
      { step: "Auditoria e Certificação", description: "Preparação e acompanhamento do processo de certificação" }
    ]
  },
  {
    slug: "treinamentos",
    icon: GraduationCap,
    title: "Treinamentos",
    description: "Capacitação de equipes em boas práticas de fabricação, segurança de bebidas e processos produtivos.",
    features: ["Boas Práticas", "BPF", "APPCC", "Treinamento de ISO", "Treinamento de Sensorial", "Entre outros"],
    fullDescription: "Nossos treinamentos são desenvolvidos para capacitar equipes em todos os níveis. Utilizamos metodologias práticas e interativas, adaptadas à realidade da sua empresa, garantindo a efetiva absorção do conhecimento e mudança de comportamento.",
    benefits: [
      "Equipes mais qualificadas",
      "Redução de erros operacionais",
      "Cultura de qualidade fortalecida",
      "Atendimento a requisitos legais",
      "Maior engajamento dos colaboradores"
    ],
    process: [
      { step: "Diagnóstico de Necessidades", description: "Identificação das lacunas de conhecimento e competências" },
      { step: "Programa Personalizado", description: "Desenvolvimento de conteúdo adaptado à sua realidade" },
      { step: "Execução", description: "Realização dos treinamentos presenciais ou online" },
      { step: "Avaliação", description: "Verificação da eficácia e absorção do conteúdo" },
      { step: "Reciclagem", description: "Planejamento de atualizações e reforços periódicos" }
    ]
  },
  {
    slug: "avaliacao-tecnica",
    icon: ClipboardCheck,
    title: "Avaliação, Adequação e Acompanhamento Técnico Industrial",
    menuTitle: "Avaliação e Adequação Técnica",
    seoTitle: "Avaliação e Adequação Técnica Industrial",
    description: "Diagnóstico de instalações, processos e documentação, plano de adequação e acompanhamento técnico das melhorias industriais.",
    fullDescription: "A Viabilizze realiza a avaliação técnica de instalações, processos e práticas industriais e acompanha as adequações identificadas. A partir da análise documental e operacional, levantamos não conformidades, riscos e oportunidades de melhoria, elaboramos um plano de ação priorizado e apoiamos sua implementação conforme o escopo contratado.",
    audience: "Indústrias em implantação, expansão ou funcionamento que buscam identificar irregularidades, organizar processos e documentação, preparar-se para fiscalizações ou manter acompanhamento técnico contínuo.",
    features: ["Diagnóstico documental e operacional", "Avaliação de instalações e processos", "Mapeamento de riscos e não conformidades", "Relatório técnico e plano de adequação", "Acompanhamento da implementação", "Monitoramento de evidências e indicadores"],
    benefits: [
      "Visão clara da situação atual",
      "Identificação de riscos e oportunidades",
      "Priorização de investimentos",
      "Acompanhamento da execução do plano",
      "Preparação para auditorias e certificações",
      "Fortalecimento da conformidade operacional"
    ],
    process: [
      { step: "Diagnóstico técnico", description: "Definição do escopo, avaliação das instalações, processos, documentos e licenças." },
      { step: "Mapeamento de irregularidades", description: "Identificação de riscos, não conformidades e oportunidades de melhoria com base nas evidências." },
      { step: "Plano de adequação", description: "Elaboração de relatório e definição de ações, responsáveis, prioridades e prazos." },
      { step: "Implementação e acompanhamento", description: "Apoio técnico à execução das melhorias, articulando parceiros habilitados quando necessário." },
      { step: "Monitoramento da conformidade", description: "Verificação do progresso, evidências e eficácia das ações no período contratado." }
    ],
    faq: [
      { question: "É possível contratar apenas a avaliação inicial?", answer: "Sim. O diagnóstico e o plano de ação podem ser contratados separadamente do acompanhamento da implementação." },
      { question: "O acompanhamento pode ser contínuo?", answer: "Sim. O formato pode ser definido por etapas, entregas ou acompanhamento periódico, conforme as necessidades da empresa." }
    ],
    related: [{ label: "Assessoria para Fiscalizações", href: "/servicos/assessoria-fiscalizacoes" }, { label: "Legalização de Empresas e Indústrias", href: "/servicos/legalizacao-empresas-industrias" }, { label: "Sistemas de Qualidade e Certificações", href: "/servicos/sistema-qualidade" }]
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(service => service.slug === slug)
}
