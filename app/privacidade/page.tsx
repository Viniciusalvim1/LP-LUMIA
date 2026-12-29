import type { Metadata } from "next";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Saiba como a Lumia coleta, usa, armazena e protege os seus dados pessoais.",
  alternates: { canonical: "/privacidade" },
};

const sections: LegalSection[] = [
  {
    heading: "Quais dados coletamos",
    body: [
      "Coletamos os dados que você nos fornece diretamente ao preencher formulários no site (como nome, e-mail e telefone), ao criar uma conta ou ao entrar em contato conosco.",
      "Também coletamos automaticamente informações de navegação, como endereço IP, tipo de dispositivo, páginas visitadas e dados de cookies, com o objetivo de melhorar a experiência e medir o desempenho do site.",
    ],
  },
  {
    heading: "Como usamos os seus dados",
    body: [
      "Utilizamos os dados para responder às suas solicitações, fornecer e melhorar nossos serviços, enviar comunicações relevantes sobre a Lumia e cumprir obrigações legais.",
      "Não vendemos seus dados pessoais a terceiros. Compartilhamos informações apenas com prestadores de serviço necessários à operação (por exemplo, hospedagem e ferramentas de análise), sempre sob obrigações de confidencialidade.",
    ],
  },
  {
    heading: "Cookies e tecnologias semelhantes",
    body: [
      "Usamos cookies e ferramentas de análise (como o Google Analytics) para entender como os visitantes utilizam o site e aprimorar nossos conteúdos e funcionalidades.",
      "Usamos também o Contentsquare (antigo Hotjar), que registra cliques, rolagem e movimentos do mouse (mapas de calor e gravações de navegação, sem identificar o visitante) para entendermos o que funciona ou não nas páginas. O que é digitado nos formulários é mascarado e não é gravado.",
      "Também fazemos uma medição própria e anônima das páginas visitadas e dos cliques em \"criar conta\" e no WhatsApp, com um código aleatório guardado em cookie, para saber por qual canal (anúncio, busca, redes sociais, parceiros) o visitante chegou. Essa medição não guarda nome, e-mail nem endereço IP.",
      "Você pode gerenciar ou desativar cookies nas configurações do seu navegador, ciente de que isso pode afetar algumas funcionalidades do site.",
    ],
  },
  {
    heading: "Integração com o Google Agenda",
    body: [
      "Se você é profissional de uma clínica cliente, pode conectar sua conta Google na Lumia. Essa conexão tem dois níveis de acesso independentes, e o segundo só é ativado se você escolher explicitamente ligá-lo.",
      "Nível padrão (ativado ao conectar): copiamos, para um calendário secundário criado especialmente para isso (chamado \"Lumia\"), os agendamentos em que você é a profissional responsável. É um sentido só — do sistema Lumia para o Google Agenda. O escopo usado (calendar.app.created) permite ao aplicativo criar e gerenciar apenas esse calendário que ele mesmo cria; não alcança seu calendário pessoal, outros calendários da sua conta, nem os compromissos que você já tinha antes de conectar. Também lemos seu endereço de e-mail do Google, só para identificar qual conta está conectada.",
      "Nível opcional (\"Importar meu calendário pessoal\", desligado por padrão): se você ativar essa opção em Configurações → Integrações, passamos a ler os eventos do seu calendário principal do Google. Cada evento encontrado bloqueia o horário correspondente na sua agenda da clínica, para evitar que um cliente seja marcado em cima de um compromisso que você já tinha — mas o evento nunca vira um agendamento com nome de cliente na Lumia, nem é compartilhado com a equipe além do horário estar indisponível. Ativar esse nível pede uma permissão adicional e mais ampla do Google (calendar.events), que só é solicitada no momento em que você liga a opção — nunca antes.",
      "Em nenhum dos dois níveis convidamos o paciente como participante do evento, nem compartilhamos o e-mail dele com o Google. Os dados usados nos eventos que a Lumia cria (nome do cliente, procedimento, horário, telefone) já existem no seu cadastro na clínica; não são usados para qualquer finalidade publicitária.",
      "Você pode desligar a importação ou revogar o acesso por completo a qualquer momento, diretamente na Lumia (Configurações → Integrações → Google Agenda) ou pela sua Conta Google, em myaccount.google.com/permissions. Ao desconectar, os dados de conexão são apagados do nosso banco; bloqueios já importados e eventos já criados no calendário \"Lumia\" permanecem até você removê-los manualmente, salvo se optar por excluir o calendário no momento da desconexão.",
    ],
  },
  {
    heading: "Dados tratados no sistema da clínica (site e aplicativo)",
    body: [
      "Quem usa o sistema da Lumia (pelo navegador ou pelo aplicativo para iPhone) são as clínicas clientes e suas equipes. Guardamos os dados da conta (nome, e-mail, telefone, CPF ou CNPJ para faturamento e senha protegida) e os dados que a própria clínica registra: clientes, agendamentos, vendas, pagamentos, fichas, prontuários, fotos, contratos e conversas.",
      "A clínica é a controladora dos dados dos seus pacientes, e a Lumia é a operadora: tratamos esses dados só para prestar o serviço contratado, conforme as instruções da clínica.",
      "No aplicativo, se você permitir, também usamos o microfone (para pedidos por voz e gravação de consulta) e as notificações do aparelho. Não usamos dados do aplicativo para publicidade nem rastreamos você em apps ou sites de terceiros.",
    ],
  },
  {
    heading: "Inteligência artificial (OpenAI)",
    body: [
      "Os recursos de IA da Lumia (Lumia AI por texto e por voz, barra da IA, cadastro inicial por conversa, transcrição e relatório de consulta, chat de suporte e agentes de atendimento no WhatsApp) usam a OpenAI, L.L.C., empresa dos Estados Unidos.",
      "Para gerar a resposta, enviamos à OpenAI: o que a pessoa digita ou fala para a IA (o áudio é transformado em texto), os dados da clínica necessários para aquela resposta (por exemplo, nomes e telefones de clientes, agendamentos, vendas, serviços e valores), o áudio da consulta quando a gravação é usada e as imagens anexadas.",
      "Nada é enviado à IA sem permissão: antes do primeiro uso, o sistema mostra o que será enviado e para quem, e pede a autorização da pessoa. A permissão pode ser retirada a qualquer momento em IA e privacidade (no aplicativo, em Menu, Conta; no computador, no botão Ajuda). Sem a permissão, os recursos de IA ficam desligados para aquela pessoa.",
      "Pelas regras da OpenAI para empresas, os dados enviados pela API não são usados para treinar os modelos dela e ficam guardados por no máximo 30 dias, apenas para segurança e prevenção de abuso.",
    ],
  },
  {
    heading: "Com quem compartilhamos dados",
    body: [
      "Usamos fornecedores para operar o serviço, cada um só com os dados de que precisa: Supabase (banco de dados, login e arquivos), Vercel (hospedagem), OpenAI (inteligência artificial), Meta (mensagens de WhatsApp que a clínica envia aos próprios clientes), NetCred, AbacatePay e Stripe (pagamentos), eNotas (notas fiscais), Google (sincronização opcional com o Google Agenda) e Apple (notificações do aplicativo).",
      "Esses fornecedores tratam os dados em nosso nome, sob contratos que exigem confidencialidade e medidas de segurança iguais ou equivalentes às descritas nesta política e na LGPD. Alguns ficam fora do Brasil; nesses casos, a transferência segue o que a LGPD permite para a execução do contrato.",
      "Não vendemos dados pessoais.",
    ],
  },
  {
    heading: "Armazenamento e segurança",
    body: [
      "Adotamos medidas técnicas e organizacionais razoáveis para proteger seus dados contra acesso não autorizado, perda ou alteração. Os dados são armazenados em servidores de provedores que seguem padrões reconhecidos de segurança.",
      "Mantemos os dados apenas pelo tempo necessário às finalidades descritas nesta política ou conforme exigido por lei.",
    ],
  },
  {
    heading: "Seus direitos (LGPD)",
    body: [
      "Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar a confirmação do tratamento, o acesso, a correção, a portabilidade, a anonimização ou a exclusão dos seus dados, bem como revogar consentimentos.",
      "Para exercer seus direitos, basta entrar em contato pelo e-mail informado ao final desta página.",
    ],
  },
  {
    heading: "Alterações nesta política",
    body: [
      "Esta Política de Privacidade pode ser atualizada periodicamente. A versão vigente estará sempre disponível nesta página, com a data da última atualização indicada no topo.",
    ],
  },
];

export default function PrivacidadePage() {
  return (
    <LegalLayout
      title="Política de Privacidade"
      updatedAt="29 de dezembro de 2026"
      intro="Esta Política de Privacidade descreve como a Lumia coleta, utiliza, armazena e protege as informações dos visitantes e usuários dos seus serviços. Ao utilizar nosso site, você concorda com as práticas aqui descritas."
      sections={sections}
    />
  );
}
