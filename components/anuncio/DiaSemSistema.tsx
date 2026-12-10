import SectionHead from "@/components/nova/SectionHead";

// LP de anúncio, seção 2 (StoryBrand: problema externo). Em vez de uma lista de
// dores, as notificações que a dona da clínica recebe num dia comum: ela se
// reconhece antes de ler qualquer argumento.
const NOTIFICACOES = [
  { app: "WhatsApp", cor: "#25D366", hora: "07:42", de: "Paciente Juliana", texto: "Oi! Não vou conseguir ir hoje às 9h 😕", custo: "Horário vazio, sem tempo de encaixar ninguém" },
  { app: "Instagram", cor: "#E1306C", hora: "09:15", de: "Direct · há 2 dias", texto: "Quanto fica o pacote de limpeza de pele?", custo: "Lead que ninguém respondeu" },
  { app: "Caderno", cor: "#C9754F", hora: "11:30", de: "Recepção", texto: "A Fernanda já fez quantas sessões do pacote mesmo?", custo: "Sessão vendida que ninguém controla" },
  { app: "WhatsApp", cor: "#25D366", hora: "14:08", de: "Paciente Renata", texto: "Pode me mandar o contrato de novo? Não achei", custo: "Papel que some na hora que precisa" },
  { app: "Planilha", cor: "#1673A3", hora: "18:50", de: "pacotes_2026_FINAL(2).xlsx", texto: "Não foi possível abrir o arquivo", custo: "Comissão calculada na mão, de novo" },
  { app: "Banco", cor: "#183A51", hora: "21:20", de: "Fim do mês", texto: "Entrou dinheiro, mas sobrou quanto?", custo: "Mês fechado sem saber o lucro" },
];

export default function DiaSemSistema() {
  return (
    <section id="dia" className="scroll-mt-24 px-3 py-24 sm:px-4 sm:py-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <SectionHead title={<>Você conhece esse dia</>}>
          Nenhuma dessas mensagens é um drama sozinha. Juntas, elas tomam o seu dia e ainda levam paciente e dinheiro
          embora sem você perceber.
        </SectionHead>

        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {NOTIFICACOES.map((n) => (
            <li key={n.hora} className="flex flex-col gap-4 rounded-[28px] bg-[#F3F6F8] p-4 sm:p-5">
              {/* a notificação, como aparece na tela do celular */}
              <div className="rounded-[20px] bg-white p-4 shadow-[0_1px_2px_rgba(24,58,81,0.06),0_8px_24px_-12px_rgba(24,58,81,0.18)]">
                <div className="flex items-center gap-2 text-[12px] text-[#183A51]/50">
                  <span className="h-5 w-5 rounded-[6px]" style={{ background: n.cor }} aria-hidden="true" />
                  <span className="font-semibold uppercase tracking-[0.06em] text-[#183A51]/60">{n.app}</span>
                  <span className="ml-auto tabular-nums">{n.hora}</span>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-[#183A51]">{n.de}</p>
                <p className="mt-0.5 text-[15px] leading-[1.45] text-[#183A51]/75">{n.texto}</p>
              </div>
              <p className="flex items-start gap-2 px-1 text-[15px] font-medium leading-[1.4] text-[#B8664A]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="mt-0.5 shrink-0" aria-hidden="true">
                  <path d="M12 8v5M12 16.5v.5" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
                {n.custo}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
