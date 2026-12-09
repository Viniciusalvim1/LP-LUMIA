import type { TemaId } from "./temas";

export interface Guia {
  slug: string;
  titulo: string;
  tema: TemaId;
  resumo: string;
  minutos: number;
  etapas: {
    titulo: string;
    paragrafos: string[];
    links?: { href: string; label: string }[];
  }[];
}

export const guias: Guia[] = [
  {
    slug: "reduzir-faltas",
    titulo: "Como reduzir faltas na clínica de estética",
    tema: "agenda",
    resumo: "Do diagnóstico à régua de confirmação: um plano para a agenda parar de furar.",
    minutos: 6,
    etapas: [
      {
        titulo: "Meça antes de mudar",
        paragrafos: [
          "Conte, nas últimas quatro semanas, quantos horários foram marcados e quantos ficaram sem comparecimento. Separe falta sem aviso de cancelamento em cima da hora.",
          "Olhe por dia da semana, horário, profissional e tipo de procedimento. A falta costuma se concentrar em alguns pontos, e é neles que vale agir primeiro.",
        ],
        links: [
          { href: "/glossario/no-show", label: "O que é no-show" },
          { href: "/calculadoras/custo-das-faltas", label: "Calculadora do custo das faltas" },
        ],
      },
      {
        titulo: "Monte a régua de confirmação",
        paragrafos: [
          "Defina quando cada mensagem sai e o que acontece quando não há resposta. Uma confirmação com antecedência dá tempo de ocupar a vaga; um lembrete no dia reduz esquecimento.",
          "A mensagem precisa pedir uma resposta simples. Texto longo é lido pela metade.",
        ],
        links: [{ href: "/modelos/mensagens-de-confirmacao", label: "Mensagens prontas de confirmação" }],
      },
      {
        titulo: "Combine a política de remarcação",
        paragrafos: [
          "Informe no momento da marcação o prazo para remarcar e o que acontece em caso de falta, principalmente em pacotes. Regra que a paciente só descobre depois vira conflito.",
          "Registre a regra no contrato do pacote e aplique do mesmo jeito para todo mundo.",
        ],
      },
      {
        titulo: "Tenha uma lista de espera viva",
        paragrafos: [
          "Quem cancela com antecedência não precisa virar prejuízo. Mantenha uma lista com o horário preferido de quem quer vir antes e avise na ordem.",
        ],
        links: [{ href: "/glossario/lista-de-espera", label: "Como funciona a lista de espera" }],
      },
      {
        titulo: "Revise todo mês",
        paragrafos: [
          "Compare a taxa de falta com a do mês anterior e anote o que mudou. Sem esse acompanhamento, a régua é abandonada na primeira semana corrida.",
        ],
      },
    ],
  },
  {
    slug: "financeiro-da-clinica",
    titulo: "Financeiro de clínica de estética, do zero",
    tema: "financeiro",
    resumo: "Separar as contas, controlar o caixa, formar preço e saber se o mês deu lucro.",
    minutos: 8,
    etapas: [
      {
        titulo: "Separe a pessoa da empresa",
        paragrafos: [
          "Conta bancária da clínica só paga despesas da clínica. A retirada de quem é dono é um valor definido, em data definida. Sem isso, nenhum número que vem depois é confiável.",
        ],
      },
      {
        titulo: "Controle o fluxo de caixa",
        paragrafos: [
          "Lance entradas e saídas na data em que o dinheiro se move. Venda parcelada aparece parcela a parcela.",
          "Projete pelo menos as próximas semanas: é a projeção que avisa do aperto enquanto ainda dá para agir.",
        ],
        links: [
          { href: "/modelos/fluxo-de-caixa", label: "Planilha de fluxo de caixa" },
          { href: "/glossario/capital-de-giro", label: "O que é capital de giro" },
        ],
      },
      {
        titulo: "Forme o preço pelo custo",
        paragrafos: [
          "Preço copiado do concorrente ignora o seu aluguel, sua equipe e sua taxa de ocupação. Calcule o custo do tempo de sala e some insumos, impostos, taxas e comissão.",
          "Depois compare com o mercado. Se o preço necessário for muito maior, o problema pode estar no custo ou nas horas ociosas.",
        ],
        links: [{ href: "/calculadoras/preco-de-procedimento", label: "Calculadora de preço" }],
      },
      {
        titulo: "Escreva a regra de comissão",
        paragrafos: [
          "Defina a base (bruto ou líquido), o momento do pagamento (na venda, no recebimento ou na execução) e o que acontece em caso de cancelamento.",
        ],
        links: [
          { href: "/calculadoras/comissao", label: "Comparar bruto e líquido" },
          { href: "/modelos/controle-de-comissoes", label: "Planilha de comissões" },
        ],
      },
      {
        titulo: "Descubra o ponto de equilíbrio e leia o resultado",
        paragrafos: [
          "Saber quanto é preciso faturar para empatar muda a conversa sobre desconto e meta. Feche o mês com um resultado simples: receita, menos custos variáveis, menos custos fixos.",
        ],
        links: [
          { href: "/calculadoras/ponto-de-equilibrio", label: "Calculadora de ponto de equilíbrio" },
          { href: "/glossario/dre", label: "O que é DRE" },
        ],
      },
    ],
  },
  {
    slug: "do-lead-ao-paciente",
    titulo: "Do lead ao paciente: o processo comercial da clínica",
    tema: "vendas",
    resumo: "Responder, avaliar, orçar e retomar sem deixar conversa esquecida no WhatsApp.",
    minutos: 7,
    etapas: [
      {
        titulo: "Desenhe o funil",
        paragrafos: [
          "Poucas etapas bastam: contato novo, em conversa, avaliação marcada, orçamento enviado, fechado ou perdido. Cada etapa precisa de um critério que qualquer pessoa da equipe reconheça.",
        ],
        links: [{ href: "/glossario/funil-de-vendas", label: "O que é funil de vendas" }],
      },
      {
        titulo: "Responda rápido e com roteiro",
        paragrafos: [
          "Quem chama costuma estar falando com mais de uma clínica. Defina quem responde em cada horário e quais perguntas fazer antes de falar em preço.",
        ],
      },
      {
        titulo: "Conduza para a avaliação",
        paragrafos: [
          "Ofereça dois horários concretos em vez de perguntar quando a pessoa pode. Confirme a avaliação como qualquer outro atendimento.",
        ],
        links: [{ href: "/modelos/mensagens-de-confirmacao", label: "Mensagens de confirmação" }],
      },
      {
        titulo: "Retome os orçamentos",
        paragrafos: [
          "Todo orçamento sem resposta precisa de uma data para o próximo contato e de um motivo registrado quando é perdido.",
        ],
        links: [
          { href: "/modelos/scripts-de-follow-up", label: "Scripts de follow-up" },
          { href: "/modelos/funil-de-leads", label: "Planilha de funil" },
        ],
      },
      {
        titulo: "Meça por origem",
        paragrafos: [
          "Anote de onde cada lead veio. Assim você compara o que cada canal traz em pacientes pagantes, não só em mensagens.",
        ],
        links: [{ href: "/calculadoras/custo-por-cliente", label: "Calculadora de CAC e retorno" }],
      },
    ],
  },
];

export const guiaPorSlug = (slug: string) => guias.find((g) => g.slug === slug);
