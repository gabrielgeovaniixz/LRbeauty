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
    scope: "Mapeamento facial visagista para encontrar o formato que acompanha a simetria do seu olhar.",
    forWhom: "Quem quer definir o formato ou corrigir um desenho que perdeu a proporção.",
    details: ["Medidas tiradas no seu rosto", "Desenho aprovado antes de começar"],
  },
  {
    id: "henna", name: "Design com henna", group: "Olhar", duration: "50 min", price: "R$ 110",
    scope: "O mesmo mapeamento do design, com pigmentação temporária para preencher e marcar o contorno.",
    forWhom: "Quem tem falhas leves ou quer mais definição sem um procedimento duradouro.",
    details: ["Pigmentação temporária", "Preenchimento ajustado ao seu tom"],
  },
  {
    id: "lamination", name: "Brow lamination", group: "Olhar", duration: "1h", price: "R$ 180",
    scope: "Alinhamento e nutrição dos fios, que passam a aceitar o penteado para cima.",
    forWhom: "Quem tem fios rebeldes ou busca volume usando a própria sobrancelha.",
    details: ["Sem pigmento na pele", "Volume com fios naturais"],
  },
  {
    id: "micro", name: "Micropigmentação", group: "Olhar", duration: "2h30", price: "R$ 490",
    scope: "Nanoblading: fios desenhados um a um para corrigir falhas e devolver densidade.",
    forWhom: "Quem tem falhas permanentes ou quer acordar com a sobrancelha pronta.",
    details: ["Anestésico tópico antes e durante", "Duração média de 8 a 18 meses, conforme a pele"],
  },
  {
    id: "limpeza", name: "Limpeza de pele profunda", group: "Pele", duration: "1h30", price: "R$ 220",
    scope: "Remoção de cravos, impurezas e células mortas com peeling de diamante e vapor de ozônio.",
    forWhom: "Quem sente a pele congestionada, áspera ou com cravos aparentes.",
    details: ["Peeling de diamante", "Intervalo sugerido de 30 a 40 dias"],
  },
  {
    id: "hidratacao", name: "Hidratação facial", group: "Pele", duration: "50 min", price: "R$ 190",
    scope: "Reposição de água na pele com ácido hialurônico de alta absorção.",
    forWhom: "Quem percebe repuxamento, opacidade ou maquiagem que craquela.",
    details: ["Ácido hialurônico", "Sessão curta, sem descamação mecânica"],
  },
  {
    id: "revitalizacao", name: "Revitalização facial", group: "Pele", duration: "1h15", price: "R$ 260",
    scope: "Protocolo com peptídeos e vitaminas voltado à firmeza e à elasticidade.",
    forWhom: "Quem nota os primeiros sinais de perda de viço e sustentação.",
    details: ["Peptídeos e vitaminas", "Avaliação da pele antes do protocolo"],
  },
  {
    id: "spa", name: "Spa facial", group: "Pele", duration: "1h45", price: "R$ 320",
    scope: "Drenagem linfática facial, máscara de ouro e aromaterapia em uma única sessão.",
    forWhom: "Quem quer cuidar da pele e, no mesmo horário, desligar.",
    details: ["Drenagem linfática facial", "Máscara e aromaterapia"],
  },
];

/** Resumo do que a própria Liliane conta no Instagram (publicação DPHM5zSjRHZ e bio do perfil). */
export const about = {
  lead: "Liliane entrou na estética em 2018, pelas sobrancelhas.",
  text: "Depois vieram os cursos de micropigmentação e a limpeza de pele. Hoje ela atende no próprio espaço, no Riacho Fundo I, e forma novas profissionais da área.",
  facts: [["Na estética desde", "2018"], ["Atendimentos", "mais de 3 mil"], ["Especialidades", "sobrancelhas e pele"]],
} as const;

export const steps = [
  { name: "Avaliação", text: "Análise da pele, da simetria facial e do que você espera. É aqui que as medidas são tiradas." },
  { name: "Desenho", text: "Definição da técnica e pré-visualização do formato, que só segue adiante com a sua aprovação." },
  { name: "Execução", text: "Aplicação minuciosa, fio a fio quando a técnica pede, em sessão reservada para você." },
  { name: "Cuidado", text: "Orientações para os dias seguintes, para o resultado assentar e durar o que deve durar." },
] as const;

export const faq = [
  { q: "A micropigmentação dói?", a: "O procedimento usa anestésico tópico antes e durante a sessão para reduzir o desconforto. A sensibilidade varia de pessoa para pessoa." },
  { q: "Quanto tempo ela dura?", a: "Em média de 8 a 18 meses. Peles oleosas tendem a perder o pigmento mais rápido, e os cuidados posteriores influenciam." },
  { q: "De quanto em quanto tempo fazer limpeza de pele?", a: "O intervalo sugerido é de 30 a 40 dias, acompanhando a renovação da pele." },
  { q: "Quais são as formas de pagamento?", a: "Cartão de crédito em até 6x sem juros, débito, dinheiro e PIX com 5% de desconto." },
] as const;

export const profiles = ["Primeira vez", "Já sou cliente", "Retoque"] as const;
export const periods = ["Sem preferência", "Manhã", "Tarde"] as const;

export type Triage = { service: ServiceId | null; profile: string; period: string; name: string; goal: string };

export function buildMessage(t: Triage) {
  const s = services.find((x) => x.id === t.service);
  return [
    "Olá, Liliane. Gostaria de agendar um horário.",
    "",
    `Procedimento: ${s ? s.name : "Quero orientação"}`,
    s ? `Referência: ${s.duration}, a partir de ${s.price}` : null,
    `Perfil: ${t.profile}`,
    `Período: ${t.period}`,
    `Nome: ${t.name.trim()}`,
    t.goal.trim() ? `Objetivo: ${t.goal.trim()}` : null,
  ].filter((l) => l !== null).join("\n");
}

export const whatsappUrl = (number: string, text: string) =>
  `https://wa.me/55${number}?text=${encodeURIComponent(text)}`;
