/**
 * Fonte única dos dados da marca. Só entra aqui o que veio do site anterior,
 * do Instagram da clínica ou foi confirmado pela cliente. Pendências ficam em AGENTS.md.
 */
export type ServiceId =
  | "design" | "henna" | "lamination" | "micro"
  | "limpeza" | "hidratacao" | "revitalizacao" | "spa";

export type Service = {
  id: ServiceId;
  name: string;
  group: "Olhar" | "Pele";
  duration: string;
  price: string;
  scope: string;
  forWhom: string;
  details: string[];
};

export const site = {
  name: "Liliane Ramos",
  descriptor: "Beauty Clinic",
  city: "Riacho Fundo I",
  state: "DF",
  instagram: "https://www.instagram.com/lila_espacobeauty/",
  handle: "@lila_espacobeauty",
  /** Só dígitos, com DDD. É a conta comercial para onde aponta o link da bio do Instagram. */
  whatsapp: "6181929079",
  phone: "(61) 8192-9079",
  hours: "Segunda a sábado, 08h às 19h",
};

export const services: Service[] = [
  {
    id: "design", name: "Design de sobrancelhas", group: "Olhar", duration: "45 min", price: "R$ 90",
    scope: "Mapeamento facial para definir o formato, a espessura e o arco que valorizam a harmonia do seu rosto.",
    forWhom: "quem deseja definir o desenho ou corrigir a proporção das sobrancelhas.",
    details: ["Medidas tiradas no seu rosto", "Desenho aprovado antes de começar"],
  },
  {
    id: "henna", name: "Design com henna", group: "Olhar", duration: "50 min", price: "R$ 110",
    scope: "Design completo com aplicação de henna, que preenche falhas e realça o contorno com pigmentação temporária.",
    forWhom: "quem tem falhas leves ou prefere sobrancelhas mais marcadas, sem um procedimento de longa duração.",
    details: ["Pigmentação temporária", "Preenchimento ajustado ao seu tom"],
  },
  {
    id: "lamination", name: "Brow lamination", group: "Olhar", duration: "1h", price: "R$ 180",
    scope: "Técnica que alinha e nutre os fios, proporcionando volume, direção e aspecto de sobrancelhas mais cheias.",
    forWhom: "fios rebeldes, desalinhados ou com crescimento irregular.",
    details: ["Sem pigmento na pele", "Volume com fios naturais"],
  },
  {
    id: "micro", name: "Micropigmentação", group: "Olhar", duration: "2h30", price: "R$ 490",
    scope: "Técnica nanoblading, com fios desenhados um a um para corrigir falhas e devolver densidade com aspecto natural.",
    forWhom: "quem tem falhas permanentes ou busca um resultado de longa duração.",
    details: ["Anestésico tópico antes e durante", "Duração média de 8 a 18 meses, conforme a pele"],
  },
  {
    id: "limpeza", name: "Limpeza de pele profunda", group: "Pele", duration: "1h30", price: "R$ 220",
    scope: "Remoção de cravos, impurezas e células mortas, com peeling de diamante e vapor de ozônio.",
    forWhom: "peles com cravos, textura irregular ou excesso de oleosidade.",
    details: ["Peeling de diamante", "Intervalo sugerido de 30 a 40 dias"],
  },
  {
    id: "hidratacao", name: "Hidratação facial", group: "Pele", duration: "50 min", price: "R$ 190",
    scope: "Tratamento com ácido hialurônico de alta absorção, que repõe a água da pele e melhora o viço e a maciez.",
    forWhom: "peles ressecadas, opacas ou com sensação de repuxamento.",
    details: ["Ácido hialurônico", "Sessão curta, sem descamação mecânica"],
  },
  {
    id: "revitalizacao", name: "Revitalização facial", group: "Pele", duration: "1h15", price: "R$ 260",
    scope: "Protocolo com peptídeos e vitaminas, voltado à firmeza, à elasticidade e à luminosidade da pele.",
    forWhom: "peles com os primeiros sinais de flacidez ou perda de viço.",
    details: ["Peptídeos e vitaminas", "Avaliação da pele antes do protocolo"],
  },
  {
    id: "spa", name: "Spa facial", group: "Pele", duration: "1h45", price: "R$ 320",
    scope: "Sessão completa com drenagem linfática facial, máscara de ouro e aromaterapia.",
    forWhom: "quem deseja unir o cuidado com a pele a um momento de relaxamento.",
    details: ["Drenagem linfática facial", "Máscara e aromaterapia"],
  },
];

/** Resumo do que a própria Liliane conta no Instagram (publicação DPHM5zSjRHZ e bio do perfil). */
export const about = {
  lead: "Especialista em sobrancelhas e estética facial, com atuação na área desde 2018.",
  text: "Liliane iniciou a carreira com o design de sobrancelhas e ampliou sua formação em micropigmentação e limpeza de pele. Hoje atende em espaço próprio, no Riacho Fundo I, e também forma novas profissionais da estética.",
  facts: [["Atuação na estética", "desde 2018"], ["Atendimentos realizados", "mais de 3 mil"], ["Especialidades", "sobrancelhas e pele"]],
} as const;

export const steps = [
  { name: "Avaliação", text: "Análise da pele, das proporções do rosto e dos seus objetivos com o procedimento." },
  { name: "Planejamento", text: "Escolha da técnica mais indicada e apresentação do desenho, que só é executado com a sua aprovação." },
  { name: "Procedimento", text: "Execução cuidadosa e precisa, em sessão reservada para o seu atendimento." },
  { name: "Pós-cuidado", text: "Orientações para os dias seguintes, que ajudam a preservar o resultado por mais tempo." },
] as const;

export const faq = [
  { q: "A micropigmentação dói?", a: "É aplicado anestésico tópico antes e durante a sessão para reduzir o desconforto. A sensibilidade varia de pessoa para pessoa." },
  { q: "Quanto tempo dura a micropigmentação?", a: "Em média, de 8 a 18 meses. A duração depende do tipo de pele e dos cuidados após o procedimento. Em peles oleosas, o pigmento tende a clarear mais rápido." },
  { q: "Com que frequência devo fazer a limpeza de pele?", a: "O intervalo recomendado é de 30 a 40 dias, de acordo com o ciclo de renovação da pele." },
  { q: "Quais são as formas de pagamento?", a: "Cartão de crédito em até 6x sem juros, débito, dinheiro e PIX com 5% de desconto." },
] as const;

export const profiles = ["Primeira vez", "Já sou cliente", "Retoque"] as const;
export const periods = ["Sem preferência", "Manhã", "Tarde"] as const;

export type Triage = { service: ServiceId | null; profile: string; period: string; name: string; goal: string };

export function buildMessage(t: Triage) {
  const s = services.find((x) => x.id === t.service);
  return [
    "Olá, Liliane. Gostaria de agendar um atendimento.",
    "",
    `Procedimento: ${s ? s.name : "Quero orientação"}`,
    s ? `Referência: ${s.duration}, a partir de ${s.price}` : null,
    `Perfil: ${t.profile}`,
    `Período: ${t.period}`,
    `Nome: ${t.name.trim()}`,
    t.goal.trim() ? `Observações: ${t.goal.trim()}` : null,
  ].filter((l) => l !== null).join("\n");
}

export const whatsappUrl = (number: string, text: string) =>
  `https://wa.me/55${number}?text=${encodeURIComponent(text)}`;
