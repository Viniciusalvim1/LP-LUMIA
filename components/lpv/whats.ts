// Link do WhatsApp das LPs de depoimento. Começa sempre com "Vim pelo site":
// é por esse texto que o CRM marca a origem do contato. Depois vem de qual
// depoimento a pessoa veio e, se ela respondeu, as respostas da qualificação.
const FONE = "5531983165920";

export function whatsDepoimento(d: { nomeCurto: string; artigo: "o" | "a" }, respostas: string[] = []) {
  const linhas = [`Olá! Vim pelo site, pelo depoimento d${d.artigo} ${d.nomeCurto}, e quero ver a Lumia na minha clínica.`, ...respostas];
  return `https://api.whatsapp.com/send/?phone=${FONE}&text=${encodeURIComponent(linhas.join("\n"))}&type=phone_number&app_absent=0`;
}
