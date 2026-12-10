// ─────────────────────────────────────────────────────────────
// LPs de anúncio por depoimento (/lp/<slug>).
// Cada anúncio de vídeo leva para a página da mesma pessoa: o rosto, a
// promessa e a frase que a pessoa acabou de ouvir no anúncio. O resto da
// página (o sistema inteiro, outros depoimentos, implantação, preço) é igual.
//
// As frases entre aspas são transcrições literais dos vídeos. Não "melhore"
// a fala de ninguém: se precisar de outra frase, tire do vídeo.
// ─────────────────────────────────────────────────────────────

const BLOB = "https://p5baoahwu1dipoiy.public.blob.vercel-storage.com";

export type BlocoId = "vender" | "atender" | "receber" | "fechar";

export type Depoente = {
  slug: string;
  nome: string;
  /** Como a pessoa aparece no WhatsApp e no rastreio. */
  nomeCurto: string;
  /** "o" ou "a": para "o depoimento do Rafael", "não é só a Carina". */
  artigo: "o" | "a";
  papel: string;
  /** Vínculo com a Lumia além de cliente: obrigatório mostrar (Conar / Meta). */
  vinculo?: string;
  titulo: string;
  subtitulo: string;
  frase: string;
  /** Números ou fatos ditos no vídeo, para a faixa logo abaixo do título. */
  fatos: { valor: string; texto: string }[];
  /** Blocos do sistema que a pessoa cita no vídeo (ganham o selo "citado"). */
  citados: BlocoId[];
  video: string;
  poster: string;
  /** Vídeo já tem legenda gravada: pode tocar mudo sozinho. */
  legendado: boolean;
  /** Frase curta para o card na lista "outros depoimentos". */
  fraseCard: string;
};

export const depoentes: Depoente[] = [
  {
    slug: "dr-alexandre",
    nome: "Dr. Alexandre Adolfo",
    nomeCurto: "Dr. Alexandre",
    artigo: "o",
    papel: "Médico especialista em olheiras",
    titulo: "Mais de 10 mil confirmações no WhatsApp sem ninguém da equipe digitar",
    subtitulo:
      "Foi o que o consultório do Dr. Alexandre economizou em cerca de cinco meses de Lumia, com agenda, CRM e financeiro no mesmo sistema.",
    frase: "Eu diria que 80% do meu tempo de gestão eu uso o sistema Lumia.",
    fatos: [
      { valor: "10 mil+", texto: "mensagens de confirmação que a equipe não precisou mandar" },
      { valor: "80%", texto: "do tempo de gestão dele acontece dentro da Lumia" },
      { valor: "1 lugar", texto: "para CRM, financeiro e agendas" },
    ],
    citados: ["vender", "atender", "fechar"],
    video: "/videos/lp/dr-alexandre.mp4",
    poster: "/videos/lp/dr-alexandre-poster.jpg",
    legendado: false,
    fraseCard: "Já economizamos mais de 10 mil mensagens de confirmação",
  },
  {
    slug: "rafael",
    nome: "Rafael",
    nomeCurto: "Rafael",
    artigo: "o",
    papel: "Clinescultural Savassi",
    titulo: "Sua equipe atende. A Lumia cuida da agenda, das mensagens e do caixa",
    subtitulo:
      "Na Clinescultural Savassi, o dia se dividia entre atender, conferir a agenda e responder o financeiro. Hoje os pacientes são avisados sozinhos e a equipe foca no atendimento.",
    frase: "Antes de conhecermos o Lumia, nossa equipe realmente estava afogada em trabalho.",
    fatos: [
      { valor: "Automático", texto: "paciente avisado de cada agendamento, sem confirmação manual" },
      { valor: "1 tela", texto: "para ver agenda, oportunidades e caixa" },
      { valor: "Equipe", texto: "de volta ao atendimento, fora da planilha" },
    ],
    citados: ["vender", "atender", "fechar"],
    video: "/videos/lp/rafael.mp4",
    poster: "/videos/lp/rafael-poster.jpg",
    legendado: false,
    fraseCard: "Nossa equipe realmente estava afogada em trabalho",
  },
  {
    slug: "franciene",
    nome: "Franciene Carra",
    nomeCurto: "Franciene",
    artigo: "a",
    papel: "Diretora da Rede Essence",
    titulo: "Seis sistemas depois, a Rede Essence parou de procurar",
    subtitulo:
      "Franciene dirige uma rede de clínicas e já tinha passado por outros seis sistemas de gestão antes de chegar à Lumia.",
    frase: "Eu já estive com outros seis sistemas e nenhum chegou aos pés da Lumia.",
    fatos: [
      { valor: "6", texto: "sistemas testados antes da Lumia" },
      { valor: "Suporte", texto: "que ajuda em tudo o que a clínica precisa" },
    ],
    citados: [],
    video: `${BLOB}/depoimentos/Depoimento%20Lumia.mp4`,
    poster: "/images/nova/capa-franciene.jpg",
    legendado: false,
    fraseCard: "Já estive com outros 6 sistemas e nenhum chegou aos pés da Lumia",
  },
  {
    slug: "carina",
    nome: "Carina",
    nomeCurto: "Carina",
    artigo: "a",
    papel: "Esteticista",
    titulo: "Completo por dentro, fácil de usar no dia a dia",
    subtitulo:
      "Carina é esteticista e usa a Lumia todos os dias: as informações e as ferramentas estão a poucos toques, e quando surge uma dúvida o suporte responde rápido.",
    frase: "Eu acho ele muito fácil, intuitivo.",
    fatos: [
      { valor: "Fácil", texto: "tudo o que ela usa, acessível em poucos toques" },
      { valor: "Rápido", texto: "suporte sempre de prontidão" },
    ],
    citados: [],
    video: "/videos/depoimento-carina.mp4",
    poster: "/images/nova/capa-carina.jpg",
    legendado: false,
    fraseCard: "O sistema é muito fácil e intuitivo",
  },
];

export function depoente(slug: string) {
  return depoentes.find((d) => d.slug === slug);
}

// O sistema inteiro em 4 momentos da clínica. É a parte que mostra que a
// Lumia não resolve "uma dor": vai do anúncio à nota fiscal.
export const blocos: {
  id: BlocoId;
  momento: string;
  titulo: string;
  texto: string;
  itens: string[];
  sai: string;
  video: string;
}[] = [
  {
    id: "vender",
    momento: "Atrair e vender",
    titulo: "O lead do anúncio não esfria no WhatsApp",
    texto: "Cada conversa vira um card no funil. Agentes de IA respondem na hora, qualificam e chamam a equipe quando precisa.",
    itens: ["Funil de WhatsApp e Instagram", "Agentes de IA no atendimento", "Pacotes e orçamentos", "Contrato com assinatura digital"],
    sai: "caderno de leads e planilha de orçamento",
    video: "treinos/funil",
  },
  {
    id: "atender",
    momento: "Agendar e atender",
    titulo: "A agenda confirma sozinha",
    texto: "Lembrete e confirmação no WhatsApp, agenda por profissional e o prontuário completo da paciente.",
    itens: ["Confirmação automática no WhatsApp", "Agenda por profissional e sala", "Fichas, anamnese e fotos", "Baixa automática de estoque"],
    sai: "agenda de papel e mensagem de confirmação uma a uma",
    video: "treinos/agenda",
  },
  {
    id: "receber",
    momento: "Receber",
    titulo: "Lumia Checkout: cobrou, caiu, baixou",
    texto: "Link de pagamento pelo WhatsApp com Pix, cartão em até 18x e boleto. A parcela fica paga no financeiro sozinha.",
    itens: ["Pix, cartão e boleto", "Link de cobrança no WhatsApp", "Baixa automática da parcela", "Sem taxa da Lumia"],
    sai: "conferir extrato e dar baixa na mão",
    video: "treinos/checkout",
  },
  {
    id: "fechar",
    momento: "Fechar o mês",
    titulo: "O financeiro fecha sem planilha",
    texto: "DRE, fluxo de caixa e comissões alimentados pelas próprias vendas, com emissão de nota fiscal automática.",
    itens: ["DRE e fluxo de caixa", "Comissões calculadas", "Nota fiscal emitida automaticamente", "Lumia AI responde sobre os números"],
    sai: "planilha do contador e fechamento no fim de semana",
    video: "financeiro",
  },
];
