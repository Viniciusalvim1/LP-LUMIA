// Assuntos que cruzam todos os formatos. Os artigos vêm do Supabase, então
// são associados pelo título/slug (primeiro assunto que casar).
export type TemaId = "agenda" | "vendas" | "financeiro" | "marketing" | "atendimento" | "gestao";

export const temas: { id: TemaId; nome: string; resumo: string; termos: RegExp }[] = [
  {
    id: "agenda",
    nome: "Agenda e faltas",
    resumo: "Confirmação, horários vazios, remarcação e como medir o que a agenda deixa de render.",
    termos: /agenda|falta|no-show|horários? vazios?/i,
  },
  {
    id: "financeiro",
    nome: "Financeiro e preço",
    resumo: "Preço de procedimento, caixa, comissão e margem: onde o dinheiro entra e onde escapa.",
    termos: /financ|faturamento|comiss|lucrativ|preço|precific/i,
  },
  {
    id: "vendas",
    nome: "Vendas e leads",
    resumo: "Funil, follow-up e orçamento: o caminho do primeiro contato até o pacote fechado.",
    termos: /funil|lead|vend|follow|crm/i,
  },
  {
    id: "marketing",
    nome: "Marketing",
    resumo: "Atrair pacientes, trazer de volta quem sumiu e saber o que cada campanha trouxe.",
    termos: /marketing|campanha|publicidade|seo|google|black friday|instagram/i,
  },
  {
    id: "atendimento",
    nome: "Atendimento e pacientes",
    resumo: "Recepção, WhatsApp, ficha, contrato e a experiência que faz a paciente voltar.",
    termos: /atendimento|paciente|contrato|ficha|anamnese/i,
  },
  {
    id: "gestao",
    nome: "Gestão da clínica",
    resumo: "Sistema, processos, pacotes, equipe e unidades para a operação sair do improviso.",
    termos: /./,
  },
];

export const temaPorId = (id: string) => temas.find((t) => t.id === id);

export function temaDoPost(post: { slug: string; title: string }): TemaId {
  const texto = `${post.title} ${post.slug.replace(/-/g, " ")}`;
  return temas.find((t) => t.termos.test(texto))!.id;
}
