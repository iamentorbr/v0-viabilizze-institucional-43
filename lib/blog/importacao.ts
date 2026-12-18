import { type BlogArticle, sources as s, serviceLinks as l } from "./types"

export const importArticles: BlogArticle[] = [
  {
    slug: "como-importar-bebidas-para-o-brasil",
    title: "Como importar bebidas para o Brasil: registro no MAPA e planejamento regulatório",
    description: "Veja como planejar a importação comercial de bebidas alcoólicas e não alcoólicas, da habilitação do importador à análise de composição e documentação.",
    category: "Importação",
    keyword: "como importar bebidas para o Brasil",
    intro: "Importar bebidas para o Brasil exige mais que negociar com um fornecedor estrangeiro e contratar o frete. A operação comercial precisa ser planejada considerando a regularização do importador, a adequação da bebida aos requisitos brasileiros e o tratamento administrativo da importação. Essa avaliação deve acontecer antes de confirmar o primeiro embarque.",
    sections: [
      { heading: "Regularize a empresa importadora antes de comprar", paragraphs: ["Para as bebidas abrangidas pela regulamentação do MAPA, o Ministério orienta que o estabelecimento esteja registrado para a atividade de importação da bebida correspondente. Caso a empresa não possua o registro aplicável, é necessário avaliar a solicitação no SIPEAGRO e os documentos da atividade.", "Em paralelo, organize os aspectos aduaneiros com os profissionais responsáveis pelo comércio exterior. A classificação fiscal e os atributos da mercadoria orientam a verificação no Simulador de Tratamento Administrativo do Siscomex; eles não substituem a classificação regulatória do produto."] },
      { heading: "Confira se a fórmula estrangeira atende às regras brasileiras", paragraphs: ["Uma bebida comercializada legalmente no exterior não é automaticamente adequada ao mercado brasileiro. Verifique categoria e denominação, componentes da formulação, limites e autorizações pertinentes de aditivos, parâmetros analíticos e exigências de rótulo. As referências de padrões de identidade e qualidade do MAPA ajudam a direcionar a avaliação.", "Solicite ao fabricante documentação técnica suficientemente detalhada para identificar divergências. Faça isso antes de pagar pelo lote, pois ajustes de formulação, rótulo ou documentação podem ser necessários."], points: ["Ficha técnica com composição e especificações.", "Modelo de rótulo e dados do fabricante.", "Documentos e certificados previstos para a categoria e a origem.", "Critérios de transporte, armazenamento e validade."] },
      { heading: "Documentação e fluxo de entrada no país", paragraphs: ["Conforme as orientações do MAPA, a certificação de importação e os procedimentos de anuência devem seguir o fluxo oficial aplicável à bebida. Consulte o portal do Ministério e o tratamento administrativo no Siscomex para identificar os formulários, declarações e documentos requeridos na operação. O procedimento pode variar de acordo com a categoria, a origem e a finalidade da importação.", "Organize uma pasta por produto e embarque, conciliando denominação, fabricante, quantidade, lotes, certificados, documentos comerciais e informações declaradas. Divergências entre as versões podem gerar exigências e custos adicionais. Não programe a venda sem verificar a efetiva liberação e as condições de comercialização."] },
      { heading: "Como reduzir o risco financeiro do primeiro embarque", paragraphs: ["Modele o custo total de chegada da mercadoria: preço de compra, logística, tributos, armazenagem, análises, possíveis ajustes de rótulo e despesas operacionais. Faça cenários, considerando também o risco de atraso. Um produto com excelente margem no preço FOB pode perder atratividade quando custos adicionais são incorporados.", "A Viabilizze pode apoiar o diagnóstico regulatório e a análise técnica do produto, integrando a avaliação à viabilidade do negócio e à equipe de comércio exterior. A execução aduaneira e fiscal deve ser conduzida pelos respectivos profissionais habilitados."] },
    ],
    faq: [
      { question: "O registro da marca estrangeira é suficiente para importar bebidas?", answer: "Não. A marca não substitui os requisitos aplicáveis ao importador, ao produto e à operação de importação." },
      { question: "Toda bebida importada segue o mesmo procedimento?", answer: "Não. Consulte o enquadramento, a origem, a finalidade e o tratamento administrativo específico no MAPA e no Siscomex." },
      { question: "Quando devo contratar uma avaliação regulatória?", answer: "Preferencialmente antes de fechar a compra, confirmar a embalagem ou autorizar o embarque." },
    ],
    sources: [s.mapaImportacao, s.mapaPadroes, s.siscomex],
    services: [l.importacao, l.mapa, l.rotulagem, l.viabilidade],
    related: ["importacao-de-alimentos-anvisa", "mapa-ou-anvisa-qual-orgao-regula-alimentos-e-bebidas", "rotulagem-de-alimentos-e-bebidas"],
  },
  {
    slug: "importacao-de-alimentos-anvisa",
    title: "Importação de alimentos e ingredientes: como avaliar as exigências da ANVISA",
    description: "Entenda os requisitos sanitários da importação de alimentos, a documentação do importador, o enquadramento do produto e a anuência antes da entrada no Brasil.",
    category: "Importação",
    keyword: "importação de alimentos ANVISA",
    intro: "A importação de alimentos e matérias-primas alimentares sujeitos à vigilância sanitária exige uma avaliação prévia da empresa e do produto. A ANVISA informa que as mercadorias sujeitas ao seu controle destinadas ao comércio, à indústria ou ao consumo direto precisam observar a anuência sanitária aplicável à importação. O planejamento começa com a finalidade da operação, e não com a chegada da carga.",
    sections: [
      { heading: "Regularização do importador e do produto são etapas distintas", paragraphs: ["Empresas importadoras de alimentos, matérias-primas alimentares ou produtos alimentícios devem verificar sua regularização perante a autoridade sanitária estadual ou municipal. A orientação oficial da ANVISA distingue essas empresas das atividades para as quais outras autorizações federais podem ser exigidas. Não aplique automaticamente ao setor alimentício exigências de medicamentos ou cosméticos.", "Para alimentos e embalagens sob o Sistema Nacional de Vigilância Sanitária, consulte as modalidades da RDC 843/2024 e os anexos vigentes da IN 281/2024. A categoria indica se a regularização ocorre por registro, notificação ou comunicação de início de importação, consideradas as exceções pertinentes."] },
      { heading: "Confirme a classificação e a finalidade da mercadoria", paragraphs: ["Um ingrediente para uso industrial pode exigir avaliação diferente de um alimento acabado para venda direta. A análise começa com a composição, processo, origem, uso previsto e identificação de ingredientes novos ou alegações. Produtos sujeitos ao MAPA têm fluxo próprio; quando há dúvidas, é necessário confirmar a competência antes do embarque.", "Consulte a NCM e os atributos da mercadoria com o responsável aduaneiro, utilize o Simulador de Tratamento Administrativo do Siscomex e confira a documentação atual exigida pelo órgão anuente. Evite usar uma operação anterior como padrão sem verificar se as características são realmente equivalentes."] },
      { heading: "Checklist técnico para negociar com o fornecedor", paragraphs: ["O fornecedor internacional deve disponibilizar informações suficientes para a avaliação da conformidade. Documentos comerciais nem sempre contêm o nível de detalhe necessário para a análise sanitária."], points: ["Composição, especificações e identificação dos ingredientes.", "Processo de produção, condições de conservação e prazo de validade.", "Rótulos, alegações e informações nutricionais aplicáveis.", "Identificação do fabricante e documentos técnicos ou certificados conforme a categoria.", "Plano de armazenamento e rastreabilidade da mercadoria."] },
      { heading: "Evite retrabalho e retenções por inconsistência documental", paragraphs: ["Compare as descrições da ficha técnica, da documentação comercial, dos rótulos e das declarações antes do embarque. Se a operação envolver armazenagem terceirizada, confira também a regularidade e os documentos da empresa armazenadora conforme as exigências sanitárias aplicáveis.", "A Viabilizze pode apoiar a avaliação de enquadramento de alimentos e ingredientes e a conformidade da documentação e rotulagem, em coordenação com os profissionais de comércio exterior. Um diagnóstico antecipado melhora a previsibilidade e permite revisar o projeto antes que o produto esteja em trânsito."] },
    ],
    faq: [
      { question: "Alimento dispensado de registro está dispensado de controle na importação?", answer: "Não necessariamente. A modalidade de regularização do alimento é diferente do tratamento sanitário da operação de importação." },
      { question: "Um ingrediente permitido no exterior pode ser usado no Brasil?", answer: "Depende da legislação brasileira, da categoria, da finalidade de uso e das condições aplicáveis ao ingrediente. Ingredientes novos podem exigir avaliação de segurança." },
      { question: "Posso usar o mesmo checklist para qualquer alimento?", answer: "O checklist é ponto de partida. A lista efetiva de documentos varia conforme o produto e a operação." },
    ],
    sources: [s.anvisaImportacao, s.anvisaRegularizacao, s.anvisaNovos, s.siscomex],
    services: [l.importacao, l.anvisa, l.rotulagem, l.regulatory],
    related: ["como-importar-bebidas-para-o-brasil", "como-regularizar-alimentos-na-anvisa", "mapa-ou-anvisa-qual-orgao-regula-alimentos-e-bebidas"],
  },
]
