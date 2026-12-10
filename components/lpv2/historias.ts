// As 3 LPs de anúncio (/lp/dr-alexandre, /lp/franciene, /lp/rafael) têm a
// mesma estrutura: hero com o vídeo, espelho do "antes", (opcional) o número,
// antes × agora com as falas, um dia com a Lumia e o conselho + oferta.
//
// As frases em `falas` e `fala` são transcrições literais dos vídeos: não
// reescreva a fala de ninguém. Se precisar de outra frase, tire do vídeo.

const BLOB = "https://p5baoahwu1dipoiy.public.blob.vercel-storage.com";

export type Historia = {
  slug: string;
  nome: string;
  nomeCurto: string;
  /** "o"/"a": "o depoimento do Rafael", "não é só a Franciene". */
  artigo: "o" | "a";
  /** "ele"/"ela", para "nas palavras dele". */
  pronome: "ele" | "ela";
  papel: string;
  video: string;
  poster: string;
  legendado: boolean;
  meta: { titulo: string; descricao: string };
  hero: {
    chapeu: string;
    titulo: string;
    destaque: string;
    texto: string;
    selos: { valor: string; texto: string }[];
  };
  reconhece: {
    titulo: string;
    pergunta: string;
    situacoes: { titulo: string; texto: string }[];
    /** quem estava no "antes": "o Dr. Alexandre", "a equipe do Rafael" */
    quemAntes: string;
    vereditoAlto: string;
    botao: string;
  };
  conta?: {
    chapeu: string;
    numero: string;
    legenda: string;
    quebra?: { v: string; t: string }[];
    texto: string;
  };
  antesAgora: {
    linhas: { tema: string; antes: string; agora: string; fala: string }[];
    frase: string;
  };
  umDiaTexto: string;
  conselho: { fala: string; titulo: string; texto: string };
};

export const historias: Historia[] = [
  {
    slug: "dr-alexandre",
    nome: "Dr. Alexandre Adolfo",
    nomeCurto: "Dr. Alexandre",
    artigo: "o",
    pronome: "ele",
    papel: "Médico especialista em olheiras",
    video: "/videos/lp/dr-alexandre.mp4",
    poster: "/videos/lp/dr-alexandre-poster.jpg",
    legendado: false,
    meta: {
      titulo: "Ele parou de gerir o consultório pelo WhatsApp",
      descricao:
        "Em cerca de cinco meses de Lumia, o consultório do Dr. Alexandre Adolfo deixou de mandar mais de 10 mil mensagens de confirmação na mão e juntou agenda, pacientes e financeiro num lugar só.",
    },
    hero: {
      chapeu: "Para médicos e donos de clínica que ainda fazem a gestão pelo WhatsApp",
      titulo: "Ele parou de gerir o consultório pelo WhatsApp.",
      destaque: "Você pode ser o próximo.",
      texto:
        "Em cerca de cinco meses de Lumia, o consultório do Dr. Alexandre Adolfo deixou de mandar mais de 10 mil mensagens de confirmação na mão e juntou agenda, pacientes e financeiro num lugar só.",
      selos: [
        { valor: "10.000+", texto: "confirmações que\nninguém digitou" },
        { valor: "80%", texto: "da gestão dele\nnum sistema só" },
      ],
    },
    reconhece: {
      titulo: "Era assim no consultório dele.",
      pergunta: "É assim no seu?",
      situacoes: [
        { titulo: "A manhã vai embora confirmando consulta", texto: "Alguém da equipe abre conversa por conversa: “Confirmando seu horário amanhã às 14h?”" },
        { titulo: "Cadeira vazia sem aviso", texto: "A paciente não respondeu, ninguém cobrou a resposta e o horário ficou parado." },
        { titulo: "Uma informação, três lugares", texto: "A agenda num app, os contatos no celular e o financeiro numa planilha. Ou na sua cabeça." },
        { titulo: "O mês só fecha com o contador", texto: "Você só descobre se o mês deu lucro semanas depois, quando alguém junta os números." },
        { titulo: "O lead do Instagram esfria", texto: "Perguntou o preço às 21h e foi respondido no dia seguinte, quando já tinha fechado em outro lugar." },
        { titulo: "O WhatsApp abre depois do expediente", texto: "O último atendimento acaba às 19h. A gestão da clínica continua no seu celular até a hora de dormir." },
      ],
      quemAntes: "o Dr. Alexandre",
      vereditoAlto: "Era exatamente esse o ponto de partida do Dr. Alexandre. Veja o que mudou.",
      botao: "Ver o que mudou para ele",
    },
    conta: {
      chapeu: "Faça a conta que ele fez",
      numero: "10.000",
      legenda: "mensagens de confirmação que a equipe do Dr. Alexandre não precisou digitar em cerca de cinco meses.",
      quebra: [
        { v: "≈ 2.000", t: "por mês" },
        { v: "≈ 90", t: "por dia útil" },
        { v: "0", t: "digitadas hoje" },
      ],
      texto:
        "São noventa conversas por dia abertas, digitadas e conferidas só para lembrar paciente do horário. Agora troque pelo volume da sua agenda: esse é o tempo da sua recepção que vai embora todos os dias, numa tarefa que um sistema faz sozinho.",
    },
    antesAgora: {
      linhas: [
        {
          tema: "Confirmações",
          antes: "A equipe digitando confirmação, uma conversa por vez.",
          agora: "O lembrete sai sozinho no WhatsApp e a paciente confirma com um toque. A agenda se atualiza.",
          fala: "Já economizamos mais de 10 mil mensagens de confirmação.",
        },
        {
          tema: "Informação",
          antes: "Agenda, CRM e financeiro, cada um num canto.",
          agora: "Tudo na mesma tela, conversando entre si: a venda vira sessão, a sessão vira receita.",
          fala: "Conseguimos centralizar CRM, financeiro e agendas em um só lugar.",
        },
        {
          tema: "Gestão",
          antes: "A gestão espalhada entre o celular, a planilha e a cabeça.",
          agora: "A clínica inteira gerida de um lugar só, do lead ao fechamento do mês.",
          fala: "Eu diria que 80% do meu tempo de gestão eu uso o sistema Lumia.",
        },
      ],
      frase: "É uma diferença enorme de como trabalharmos antes e de como podemos trabalhar agora.",
    },
    umDiaTexto: "Do lembrete das 7h à nota fiscal no fim do dia, sem trocar de aplicativo. É isso que ele quer dizer com “em um só lugar”.",
    conselho: {
      fala: "Se eu pudesse dar algum conselho para um colega da área de saúde: experimente o sistema Lumia.",
      titulo: "Experimente do jeito que ele recomendou",
      texto:
        "Um especialista mostra a Lumia montada para a sua clínica, com os seus serviços e a sua agenda. Se fizer sentido, a sua rotina começa a mudar ainda nesta semana.",
    },
  },

  {
    slug: "franciene",
    nome: "Franciene Carra",
    nomeCurto: "Franciene",
    artigo: "a",
    pronome: "ela",
    papel: "Diretora da Rede Essence",
    video: `${BLOB}/depoimentos/Depoimento%20Lumia.mp4`,
    poster: "/images/nova/capa-franciene.jpg",
    legendado: false,
    meta: {
      titulo: "Seis sistemas depois, ela parou de procurar",
      descricao:
        "Franciene Carra, diretora da Rede Essence, passou por outros seis sistemas de gestão antes da Lumia. Veja o que fez ela parar de procurar.",
    },
    hero: {
      chapeu: "Para quem já trocou de sistema e se arrependeu",
      titulo: "Seis sistemas depois, ela parou de procurar.",
      destaque: "Comece pelo que funcionou.",
      texto:
        "Franciene Carra dirige a Rede Essence e passou por outros seis sistemas de gestão antes da Lumia. Hoje ela indica de olhos fechados. E para você não começar do zero, a nossa equipe migra os seus dados.",
      selos: [
        { valor: "6", texto: "sistemas testados\nantes da Lumia" },
        { valor: "40 dias", texto: "de garantia para\nvocê ter certeza" },
      ],
    },
    reconhece: {
      titulo: "Trocar de sistema cansa.",
      pergunta: "Quantas destas você já viveu?",
      situacoes: [
        { titulo: "Pagou o sistema e voltou para a planilha", texto: "Ninguém da equipe se adaptou e, em poucos meses, tudo estava de novo no caderno e no WhatsApp." },
        { titulo: "A migração deu mais trabalho que o sistema", texto: "Exportar, importar, conferir paciente por paciente. E ainda perder parte do histórico no caminho." },
        { titulo: "O suporte some depois da venda", texto: "Na contratação, atenção total. Na primeira dúvida, um chamado que demora dias para ter resposta." },
        { titulo: "Um sistema para cada coisa", texto: "Um para a agenda, outro para o financeiro, outro para o WhatsApp. E nenhum conversa com o outro." },
        { titulo: "Cada unidade faz de um jeito", texto: "Sem um padrão, você só sabe como está cada clínica quando alguém manda o relatório." },
        { titulo: "Medo de trocar de novo", texto: "Você sabe que o sistema atual não serve, mas trocar parece arriscado demais." },
      ],
      quemAntes: "a Franciene",
      vereditoAlto: "A Franciene passou por isso seis vezes antes de parar na Lumia. Veja o que mudou.",
      botao: "Ver o que mudou para ela",
    },
    conta: {
      chapeu: "O custo de cada troca",
      numero: "6",
      legenda: "sistemas de gestão que a Franciene testou antes de chegar à Lumia.",
      texto:
        "Cada troca custa dados para migrar, equipe para treinar de novo e meses até a rotina voltar ao normal. Por isso a migração dos seus pacientes, da agenda e do financeiro é feita pela nossa equipe. E você ainda tem 40 dias de garantia para ter certeza de que dessa vez é a última troca.",
    },
    antesAgora: {
      linhas: [
        {
          tema: "Sistema",
          antes: "Seis sistemas testados, nenhum ficou.",
          agora: "Agenda, atendimento, vendas e financeiro num sistema só, e a busca acabou.",
          fala: "Eu já estive com outros seis sistemas e nenhum chegou aos pés da Lumia.",
        },
        {
          tema: "Suporte",
          antes: "Dúvida aberta em chamado e resposta dias depois.",
          agora: "Um time que responde rápido e acompanha a clínica de perto.",
          fala: "Segurança, disponibilidade, ajuda em tudo o que a gente precisa.",
        },
        {
          tema: "Confiança",
          antes: "Receio de recomendar um sistema e ele falhar.",
          agora: "Uma parceria que ela indica para outras clínicas.",
          fala: "Eu indico os meninos de olhos fechados.",
        },
      ],
      frase: "Eu nunca, em toda a minha trajetória profissional, consegui ter acesso a uma empresa tão boa, tão qualificada.",
    },
    umDiaTexto: "Do lembrete das 7h à nota fiscal no fim do dia, sem trocar de aplicativo. Tudo o que a Rede Essence precisava, num sistema só.",
    conselho: {
      fala: "Eu indico os meninos de olhos fechados.",
      titulo: "Ela indica de olhos fechados. Você pode testar de olhos abertos.",
      texto:
        "Um especialista mostra a Lumia montada para a sua clínica e cuida da migração do sistema que você usa hoje. Você testa, paga metade no primeiro mês e ainda tem 40 dias para desistir.",
    },
  },

  {
    slug: "rafael",
    nome: "Rafael",
    nomeCurto: "Rafael",
    artigo: "o",
    pronome: "ele",
    papel: "Clinescultural Savassi",
    video: "/videos/lp/rafael.mp4",
    poster: "/videos/lp/rafael-poster.jpg",
    legendado: false,
    meta: {
      titulo: "A equipe estava afogada em trabalho. Hoje ela foca no atendimento",
      descricao:
        "Na Clinescultural Savassi, o dia se dividia entre atender, conferir a agenda e responder o financeiro. Veja como a Lumia passou a cuidar dessa gestão.",
    },
    hero: {
      chapeu: "Para clínicas com a equipe sobrecarregada",
      titulo: "A equipe estava afogada em trabalho.",
      destaque: "Hoje ela foca no atendimento.",
      texto:
        "Na Clinescultural Savassi, o dia se dividia entre atender o paciente, conferir a agenda e responder o financeiro. Com a Lumia, os pacientes são avisados sozinhos e agenda, oportunidades e caixa ficam numa tela só.",
      selos: [
        { valor: "Automático", texto: "aviso de cada\nagendamento" },
        { valor: "1 tela", texto: "agenda, oportunidades\ne caixa" },
      ],
    },
    reconhece: {
      titulo: "Era assim na Clinescultural.",
      pergunta: "É assim na sua?",
      situacoes: [
        { titulo: "Atende e ainda confere a agenda", texto: "Entre uma paciente e outra, alguém da equipe para tudo para ver quem vem depois." },
        { titulo: "O financeiro no meio do atendimento", texto: "Mensagem de cobrança, comprovante de Pix e dúvida de parcela chegando enquanto a equipe atende." },
        { titulo: "Confirmação na mão", texto: "Uma paciente por vez, todos os dias, para não ter horário vazio." },
        { titulo: "Ninguém sabe quanto entrou hoje", texto: "Para ver o caixa do dia, alguém precisa juntar extrato, maquininha e planilha." },
        { titulo: "Oportunidade perdida no WhatsApp", texto: "A paciente pediu orçamento, a conversa desceu na lista e ninguém lembrou de retomar." },
        { titulo: "Pouco tempo para o paciente", texto: "A equipe é boa no atendimento, mas passa metade do dia em tarefa de escritório." },
      ],
      quemAntes: "a equipe do Rafael",
      vereditoAlto: "Era exatamente assim que a equipe do Rafael se sentia. Veja o que mudou.",
      botao: "Ver o que mudou para eles",
    },
    antesAgora: {
      linhas: [
        {
          tema: "Equipe",
          antes: "O dia dividido entre atender, conferir a agenda e responder o financeiro.",
          agora: "A Lumia cuida da gestão e a equipe volta para o atendimento.",
          fala: "Nossos dias se dividiam entre atender o paciente, conferir a agenda, mensagem do financeiro, e a Lumia passou a cuidar dessa gestão para nós.",
        },
        {
          tema: "Confirmações",
          antes: "Confirmação manual, uma paciente por vez.",
          agora: "Cada paciente é avisada do agendamento automaticamente e confirma com um toque.",
          fala: "Sua automatização eliminou muitas confirmações manuais.",
        },
        {
          tema: "Visão",
          antes: "Para saber como está o caixa, alguém precisa juntar os números.",
          agora: "Agenda, oportunidades e caixa numa tela que se entende de primeira.",
          fala: "É um sistema visual que você nem acreditaria.",
        },
      ],
      frase: "É uma diferença gigantesca em como a gente atuava antes e como a gente está agora.",
    },
    umDiaTexto: "Do lembrete das 7h à nota fiscal no fim do dia, sem trocar de aplicativo. É a gestão que a Lumia passou a cuidar na clínica do Rafael.",
    conselho: {
      fala: "E foi exatamente aí que começamos a focar totalmente nos nossos atendimentos.",
      titulo: "Devolva a sua equipe para o atendimento",
      texto:
        "Um especialista mostra a Lumia montada para a sua clínica, com os seus serviços e a sua agenda. Se fizer sentido, a sua equipe começa a sentir a diferença ainda nesta semana.",
    },
  },
];

export function historia(slug: string) {
  return historias.find((h) => h.slug === slug);
}

// A oferta das LPs de anúncio. Mudou aqui, muda nas três páginas.
export const OFERTA = {
  teste: "7 dias grátis para testar",
  desconto: "50% de desconto no 1º mês",
  garantia: "Garantia de 40 dias: não gostou, devolvemos seu dinheiro",
  migracao: "Migração dos seus dados feita pela nossa equipe",
  resumo: "7 dias grátis · 50% off no 1º mês · garantia de 40 dias",
};
