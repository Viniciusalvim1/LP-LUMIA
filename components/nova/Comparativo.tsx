import SectionHead from "./SectionHead";

// Seção 5: comparação por TIPO de ferramenta (sem citar concorrente).
type Nivel = "sim" | "parcial" | "nao";

// [rótulo curto no celular, rótulo completo]
const COLUNAS: [string, string][] = [
  ["Lumia", "Lumia"],
  ["Agenda comum", "Sistema de agenda comum"],
  ["Planilha", "Planilha + WhatsApp"],
];

const LINHAS: { item: string; v: [Nivel, Nivel, Nivel] }[] = [
  { item: "Agenda com lembrete no WhatsApp", v: ["sim", "parcial", "nao"] },
  { item: "Funil de vendas ligado ao WhatsApp e Instagram", v: ["sim", "nao", "parcial"] },
  { item: "Pacote vendido que já vira sessões", v: ["sim", "parcial", "nao"] },
  { item: "Contrato com assinatura digital", v: ["sim", "parcial", "nao"] },
  { item: "Financeiro com DRE e comissões", v: ["sim", "parcial", "parcial"] },
  { item: "Cobrança por Pix e cartão com baixa automática", v: ["sim", "nao", "nao"] },
  { item: "Agentes de IA no atendimento", v: ["sim", "nao", "nao"] },
  { item: "Tudo num login só", v: ["sim", "nao", "nao"] },
];

export default function Comparativo() {
  return (
    <section id="comparativo" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <SectionHead title={<>Um sistema no lugar de cinco</>}>
          Agenda numa ferramenta, funil em outra, contrato numa terceira e o financeiro na planilha. Juntar sistema de agenda,
          CRM com WhatsApp e assinatura digital pode passar de R$ 700 por mês, e o dinheiro escapa onde elas não conversam.
        </SectionHead>

        <div className="relative overflow-hidden rounded-[28px] bg-[#F3F6F8] p-2 sm:p-5">
          <table className="w-full table-fixed border-separate border-spacing-y-1.5 text-left">
            <caption className="sr-only">Comparação entre a Lumia, um sistema de agenda comum e planilha com WhatsApp</caption>
            <thead>
              <tr className="text-[13px] text-[#183A51]/60 sm:text-[14px]">
                <th scope="col" className="w-auto px-3 pb-2 font-medium sm:px-4">
                  <span className="sr-only">Recurso</span>
                </th>
                {COLUNAS.map(([curto, longo], i) => (
                  <th key={longo} scope="col" className={`w-[64px] px-1 pb-2 text-center align-bottom text-[12px] leading-tight sm:w-[150px] sm:px-3 sm:text-[14px] lg:w-[220px] ${i === 0 ? "font-semibold text-[#183A51]" : "font-medium"}`}>
                    <span className="sm:hidden">{curto}</span>
                    <span className="hidden sm:inline">{longo}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {LINHAS.map((l) => (
                <tr key={l.item} className="bg-white">
                  <th scope="row" className="rounded-l-[14px] px-3 py-3.5 text-[14px] font-medium leading-snug sm:px-4 sm:py-4 sm:text-[16px] text-[#183A51] sm:text-[16px]">
                    {l.item}
                  </th>
                  {l.v.map((n, i) => (
                    <td key={i} className={`px-1 py-3.5 text-center sm:px-3 sm:py-4 ${i === 2 ? "rounded-r-[14px]" : ""} ${i === 0 ? "bg-[#4CB794]/[0.07]" : ""}`}>
                      <Marca n={n} destaque={i === 0} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2 text-[13px] text-[#183A51]/60 sm:text-[14px]">
            <div className="flex flex-wrap items-center gap-5">
              <span className="flex items-center gap-2"><Marca n="sim" /> Nativo</span>
              <span className="flex items-center gap-2"><Marca n="parcial" /> Parcial, pago à parte ou manual</span>
              <span className="flex items-center gap-2"><Marca n="nao" /> Não tem</span>
            </div>
            <span>Comparação por tipo de ferramenta, sem avaliar produtos específicos.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marca({ n, destaque }: { n: Nivel; destaque?: boolean }) {
  if (n === "sim")
    return (
      <span className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full ${destaque ? "bg-[#4CB794]" : "bg-[#183A51]"} text-white`}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
        <span className="sr-only">Sim</span>
      </span>
    );
  if (n === "parcial")
    return (
      <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#183A51]/10 text-[#183A51]/70">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" aria-hidden="true"><path d="M6 12h12" /></svg>
        <span className="sr-only">Parcial</span>
      </span>
    );
  return (
    <span className="relative inline-flex h-7 w-7 items-center justify-center text-[#183A51]/35">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      <span className="sr-only">Não</span>
    </span>
  );
}
