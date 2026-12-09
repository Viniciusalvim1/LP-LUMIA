import type { TemaId } from "./temas";

export type Formato = "moeda" | "percentual" | "numero";
// min/max/passo valem para o controle deslizante; digitando, dá para passar do max.
export type Campo = { id: string; rotulo: string; formato: Formato; padrao: number; max: number; passo: number; min?: number; ajuda?: string };
export type Saida = { rotulo: string; valor: number; formato: Formato; destaque?: boolean };

export interface Calculadora {
  slug: string;
  nome: string;
  resumo: string;
  tema: TemaId;
  campos: Campo[];
  premissas: string[];
  // devolve texto quando os dados não permitem calcular
  calcular: (v: Record<string, number>) => Saida[] | string;
}

export const calculadoras: Calculadora[] = [
  {
    slug: "preco-de-procedimento",
    nome: "Preço de procedimento",
    resumo: "Chegue ao preço que paga insumo, hora da sala, taxas, comissão e ainda deixa a margem que você quer.",
    tema: "financeiro",
    campos: [
      { id: "insumos", rotulo: "Insumos e descartáveis por atendimento", formato: "moeda", padrao: 60, max: 1000, passo: 5, ajuda: "Tudo que é gasto em um atendimento." },
      { id: "fixo", rotulo: "Custo fixo mensal da clínica", formato: "moeda", padrao: 25000, max: 150000, passo: 500, ajuda: "Aluguel, salários fixos, contas e sistemas." },
      { id: "horas", rotulo: "Horas de atendimento por mês", formato: "numero", padrao: 250, max: 1000, passo: 5, ajuda: "Some as horas realmente ocupadas de todas as salas." },
      { id: "minutos", rotulo: "Duração do procedimento (minutos)", formato: "numero", padrao: 60, max: 240, passo: 5, ajuda: "Tempo de sala ocupada, com preparo." },
      { id: "impostos", rotulo: "Impostos sobre a venda", formato: "percentual", padrao: 8, max: 30, passo: 0.5, ajuda: "Confirme a alíquota com seu contador." },
      { id: "cartao", rotulo: "Taxa de cartão", formato: "percentual", padrao: 4, max: 20, passo: 0.1, ajuda: "Taxa média da sua maquininha." },
      { id: "comissao", rotulo: "Comissão", formato: "percentual", padrao: 10, max: 60, passo: 1, ajuda: "Quanto vai para quem vende ou executa." },
      { id: "margem", rotulo: "Margem de lucro desejada", formato: "percentual", padrao: 25, max: 60, passo: 1, ajuda: "O que deve sobrar de lucro em cada venda." },
    ],
    premissas: [
      "Custo da hora = custo fixo mensal dividido pelas horas de atendimento.",
      "Preço = (insumos + custo do tempo) ÷ (1 − impostos − cartão − comissão − margem).",
    ],
    calcular: (v) => {
      if (v.horas <= 0) return "Informe as horas de atendimento por mês.";
      const sobra = 1 - (v.impostos + v.cartao + v.comissao + v.margem) / 100;
      if (sobra <= 0) return "Impostos, taxas, comissão e margem somam 100% ou mais. Reduza algum deles.";
      const tempo = (v.fixo / v.horas) * (v.minutos / 60);
      const custo = v.insumos + tempo;
      const preco = custo / sobra;
      return [
        { rotulo: "Preço sugerido", valor: preco, formato: "moeda", destaque: true },
        { rotulo: "Custo do tempo de sala", valor: tempo, formato: "moeda" },
        { rotulo: "Insumos + tempo", valor: custo, formato: "moeda" },
        { rotulo: "Lucro por atendimento", valor: preco * (v.margem / 100), formato: "moeda" },
      ];
    },
  },
  {
    slug: "ponto-de-equilibrio",
    nome: "Ponto de equilíbrio",
    resumo: "Quanto a clínica precisa faturar no mês só para empatar, e quantos atendimentos isso representa.",
    tema: "financeiro",
    campos: [
      { id: "fixo", rotulo: "Custo fixo mensal", formato: "moeda", padrao: 25000, max: 150000, passo: 500, ajuda: "Aluguel, salários fixos, contas e sistemas." },
      { id: "variavel", rotulo: "Custos variáveis sobre o faturamento", formato: "percentual", padrao: 40, max: 90, passo: 1, ajuda: "Insumos, impostos, cartão e comissões." },
      { id: "ticket", rotulo: "Ticket médio", formato: "moeda", padrao: 350, max: 3000, passo: 10, ajuda: "Faturamento do mês dividido pelo número de vendas." },
    ],
    premissas: [
      "Faturamento de equilíbrio = custo fixo ÷ (1 − custos variáveis).",
      "Atendimentos = faturamento de equilíbrio ÷ ticket médio, arredondado para cima.",
    ],
    calcular: (v) => {
      if (v.variavel >= 100) return "Com custos variáveis de 100% ou mais não existe ponto de equilíbrio.";
      if (v.ticket <= 0) return "Informe o ticket médio.";
      const faturamento = v.fixo / (1 - v.variavel / 100);
      return [
        { rotulo: "Faturamento para empatar", valor: faturamento, formato: "moeda", destaque: true },
        { rotulo: "Atendimentos no mês", valor: Math.ceil(faturamento / v.ticket), formato: "numero" },
        { rotulo: "Margem de contribuição por atendimento", valor: v.ticket * (1 - v.variavel / 100), formato: "moeda" },
      ];
    },
  },
  {
    slug: "custo-das-faltas",
    nome: "Custo das faltas",
    resumo: "O valor dos horários que ficaram vazios e quanto volta se a taxa de falta cair.",
    tema: "agenda",
    campos: [
      { id: "marcados", rotulo: "Horários marcados por mês", formato: "numero", padrao: 200, max: 1500, passo: 10, ajuda: "Total agendado, contando quem faltou." },
      { id: "falta", rotulo: "Taxa de falta atual", formato: "percentual", padrao: 15, max: 50, passo: 1, ajuda: "Faltas divididas pelo total agendado." },
      { id: "meta", rotulo: "Taxa de falta que você quer alcançar", formato: "percentual", padrao: 8, max: 50, passo: 1, ajuda: "Onde você quer chegar." },
      { id: "valor", rotulo: "Valor médio do atendimento", formato: "moeda", padrao: 200, max: 2000, passo: 10, ajuda: "Valor médio de uma sessão ou consulta." },
    ],
    premissas: [
      "Considera que o horário da falta não foi ocupado por outra paciente.",
      "É receita não realizada, não prejuízo líquido: insumos não usados não foram descontados.",
    ],
    calcular: (v) => {
      const mes = v.marcados * (v.falta / 100) * v.valor;
      const volta = v.marcados * (Math.max(v.falta - v.meta, 0) / 100) * v.valor;
      return [
        { rotulo: "Deixado de faturar por mês", valor: mes, formato: "moeda", destaque: true },
        { rotulo: "Em 12 meses", valor: mes * 12, formato: "moeda" },
        { rotulo: "Faltas por mês", valor: v.marcados * (v.falta / 100), formato: "numero" },
        { rotulo: "Recuperado por mês ao atingir a meta", valor: volta, formato: "moeda" },
      ];
    },
  },
  {
    slug: "custo-por-cliente",
    nome: "Custo por lead, CAC e retorno",
    resumo: "Veja quanto custou cada contato, cada paciente nova e quanto a campanha devolveu.",
    tema: "marketing",
    campos: [
      { id: "investimento", rotulo: "Investimento na campanha", formato: "moeda", padrao: 3000, max: 50000, passo: 100, ajuda: "Quanto a campanha custou no período." },
      { id: "leads", rotulo: "Leads gerados", formato: "numero", padrao: 150, max: 2000, passo: 5, ajuda: "Contatos que chegaram por ela." },
      { id: "clientes", rotulo: "Pacientes que compraram", formato: "numero", padrao: 18, max: 500, passo: 1, ajuda: "Quantos desses compraram." },
      { id: "ticket", rotulo: "Valor médio da primeira compra", formato: "moeda", padrao: 600, max: 5000, passo: 50, ajuda: "Média da primeira compra." },
    ],
    premissas: [
      "Considera só o investimento informado. Para o CAC completo, some o custo de quem atende os leads.",
      "Retorno = receita da primeira compra ÷ investimento.",
    ],
    calcular: (v) => {
      if (v.investimento <= 0 || v.leads <= 0 || v.clientes <= 0) return "Preencha investimento, leads e pacientes com valores maiores que zero.";
      const receita = v.clientes * v.ticket;
      return [
        { rotulo: "Custo por paciente nova (CAC)", valor: v.investimento / v.clientes, formato: "moeda", destaque: true },
        { rotulo: "Custo por lead", valor: v.investimento / v.leads, formato: "moeda" },
        { rotulo: "Conversão de lead em paciente", valor: (v.clientes / v.leads) * 100, formato: "percentual" },
        { rotulo: "Receita da primeira compra", valor: receita, formato: "moeda" },
        { rotulo: "Retorno por real investido", valor: receita / v.investimento, formato: "numero" },
      ];
    },
  },
  {
    slug: "comissao",
    nome: "Comissão sobre bruto ou líquido",
    resumo: "Compare quanto a comissão muda quando a base desconta taxas, impostos e insumos.",
    tema: "financeiro",
    campos: [
      { id: "venda", rotulo: "Valor da venda", formato: "moeda", padrao: 1200, max: 20000, passo: 50, ajuda: "Valor cobrado da paciente." },
      { id: "cartao", rotulo: "Taxa de cartão", formato: "percentual", padrao: 4, max: 20, passo: 0.1, ajuda: "Taxa da forma de pagamento usada." },
      { id: "impostos", rotulo: "Impostos", formato: "percentual", padrao: 8, max: 30, passo: 0.5, ajuda: "Imposto que incide sobre a venda." },
      { id: "insumos", rotulo: "Insumos usados", formato: "moeda", padrao: 180, max: 3000, passo: 10, ajuda: "Material gasto para executar." },
      { id: "comissao", rotulo: "Percentual de comissão", formato: "percentual", padrao: 10, max: 60, passo: 1, ajuda: "Percentual combinado com o profissional." },
    ],
    premissas: [
      "Base líquida = venda − taxa de cartão − impostos − insumos.",
      "A regra que vale é a combinada em contrato com a equipe. Esta conta só compara os dois formatos.",
    ],
    calcular: (v) => {
      const base = Math.max(v.venda * (1 - (v.cartao + v.impostos) / 100) - v.insumos, 0);
      const bruto = v.venda * (v.comissao / 100);
      const liquido = base * (v.comissao / 100);
      return [
        { rotulo: "Comissão sobre o líquido", valor: liquido, formato: "moeda", destaque: true },
        { rotulo: "Comissão sobre o bruto", valor: bruto, formato: "moeda" },
        { rotulo: "Base líquida", valor: base, formato: "moeda" },
        { rotulo: "Diferença entre os dois formatos", valor: bruto - liquido, formato: "moeda" },
      ];
    },
  },
];

export const calculadoraPorSlug = (slug: string) => calculadoras.find((c) => c.slug === slug);
