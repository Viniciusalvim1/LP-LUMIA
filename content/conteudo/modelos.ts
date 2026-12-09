import type { TemaId } from "./temas";

export interface Modelo {
  slug: string;
  nome: string;
  tipo: "Planilha" | "Mensagens" | "Checklist";
  tema: TemaId;
  resumo: string;
  comoUsar: string[];
  arquivo?: string; // planilhas: gerado por scripts/gerar-planilhas.py
  blocos?: { titulo: string; texto: string }[];
}

export const modelos: Modelo[] = [
  {
    slug: "fluxo-de-caixa",
    nome: "Planilha de fluxo de caixa",
    tipo: "Planilha",
    tema: "financeiro",
    resumo: "Entradas, saídas e saldo acumulado, lançamento por lançamento.",
    arquivo: "/modelos/fluxo-de-caixa.xlsx",
    comoUsar: [
      "Apague as linhas de exemplo e informe o saldo inicial.",
      "Lance cada entrada e saída na data em que o dinheiro se move, não na data da venda.",
      "Confira o saldo acumulado com o extrato uma vez por semana.",
    ],
  },
  {
    slug: "precificacao",
    nome: "Planilha de precificação",
    tipo: "Planilha",
    tema: "financeiro",
    resumo: "Calcule o preço de vários procedimentos lado a lado.",
    arquivo: "/modelos/precificacao.xlsx",
    comoUsar: [
      "Preencha o custo da hora no topo da planilha.",
      "Cada linha é um procedimento: insumos, duração e percentuais.",
      "A coluna de preço sugerido se calcula sozinha.",
    ],
  },
  {
    slug: "controle-de-pacotes",
    nome: "Controle de pacotes de sessões",
    tipo: "Planilha",
    tema: "gestao",
    resumo: "Quantas sessões foram vendidas, feitas e quantas ainda faltam por paciente.",
    arquivo: "/modelos/controle-de-pacotes.xlsx",
    comoUsar: [
      "Registre o pacote no dia da venda.",
      "Atualize as sessões realizadas ao final de cada atendimento.",
      "Filtre quem tem saldo e não tem próxima data marcada.",
    ],
  },
  {
    slug: "controle-de-comissoes",
    nome: "Controle de comissões",
    tipo: "Planilha",
    tema: "financeiro",
    resumo: "Base de cálculo, percentual e valor a pagar por profissional.",
    arquivo: "/modelos/controle-de-comissoes.xlsx",
    comoUsar: [
      "Defina e registre a regra: sobre o bruto ou sobre o líquido.",
      "Lance cada venda com os descontos que a regra prevê.",
      "Filtre por profissional no fechamento do mês.",
    ],
  },
  {
    slug: "funil-de-leads",
    nome: "Planilha de funil de leads",
    tipo: "Planilha",
    tema: "vendas",
    resumo: "Cada contato com etapa, valor do orçamento e data do próximo retorno.",
    arquivo: "/modelos/funil-de-leads.xlsx",
    comoUsar: [
      "Registre todo contato no mesmo dia, com a origem.",
      "Nunca deixe um lead aberto sem data de próximo contato.",
      "No fim do mês, conte quantos passaram por cada etapa.",
    ],
  },
  {
    slug: "mensagens-de-confirmacao",
    nome: "Mensagens de confirmação no WhatsApp",
    tipo: "Mensagens",
    tema: "agenda",
    resumo: "Textos curtos para confirmar, lembrar e remarcar sem soar como robô.",
    comoUsar: ["Troque o que está entre colchetes.", "Envie a confirmação com antecedência suficiente para ocupar o horário se houver desistência."],
    blocos: [
      { titulo: "Confirmação na véspera", texto: "Oi, [nome]! Passando para confirmar seu horário amanhã, [dia], às [hora], com [profissional]. Você confirma? Responda 1 para confirmar ou 2 para remarcar." },
      { titulo: "Lembrete no dia", texto: "[nome], te esperamos hoje às [hora]. Endereço: [endereço]. Se for atrasar, avise por aqui que a gente se organiza." },
      { titulo: "Sem resposta", texto: "Oi, [nome]. Ainda não recebi sua confirmação para [dia] às [hora]. Consegue me responder até [limite]? Temos outras pacientes aguardando esse horário." },
      { titulo: "Depois de uma falta", texto: "[nome], sentimos sua falta hoje. Aconteceu alguma coisa? Quando quiser, te mando os próximos horários livres." },
    ],
  },
  {
    slug: "scripts-de-follow-up",
    nome: "Scripts de follow-up de orçamento",
    tipo: "Mensagens",
    tema: "vendas",
    resumo: "Sequência de retomada para quem recebeu o orçamento e não respondeu.",
    comoUsar: ["Retome com algo útil, não só perguntando se a pessoa decidiu.", "Pare quando ela pedir, e registre o motivo."],
    blocos: [
      { titulo: "Um ou dois dias depois", texto: "Oi, [nome]! Ficou alguma dúvida sobre o [procedimento] que conversamos? Posso explicar como são as sessões ou as formas de pagamento." },
      { titulo: "Na semana seguinte", texto: "[nome], lembrei que você comentou sobre [queixa]. Tenho horário para avaliação [dia] e [dia]. Algum funciona?" },
      { titulo: "Um mês depois", texto: "Oi, [nome]. Vou encerrar seu atendimento por aqui para não te incomodar. Se o [procedimento] ainda fizer sentido, é só me chamar." },
    ],
  },
  {
    slug: "checklist-da-recepcao",
    nome: "Checklist diário da recepção",
    tipo: "Checklist",
    tema: "atendimento",
    resumo: "Abertura, meio do dia e fechamento, para nada depender da memória.",
    comoUsar: ["Adapte à rotina da clínica.", "Deixe visível no posto de trabalho e revise a cada mês."],
    blocos: [
      { titulo: "Abertura", texto: "☐ Conferir a agenda do dia e os profissionais presentes\n☐ Ver quem ainda não confirmou\n☐ Separar fichas e contratos pendentes de assinatura\n☐ Conferir o caixa inicial" },
      { titulo: "Durante o dia", texto: "☐ Responder mensagens novas\n☐ Oferecer horários vagos à lista de espera\n☐ Registrar pagamentos na hora\n☐ Marcar o retorno antes de a paciente sair" },
      { titulo: "Fechamento", texto: "☐ Conferir o caixa\n☐ Enviar as confirmações de amanhã\n☐ Registrar faltas e motivos\n☐ Anotar pendências para o próximo turno" },
    ],
  },
];

export const modeloPorSlug = (slug: string) => modelos.find((m) => m.slug === slug);
