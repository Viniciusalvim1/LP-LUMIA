import { SIGNUP_URL, WHATSAPP_URL } from "./links";
import SectionHead from "./SectionHead";

// Seção 8: cartão único com preço por dia, a partir do plano mais barato (CRM).
// Valores = tabela de planos no banco (crm_149 e mensal_349).
const PLANOS = [
  {
    nome: "Lumia CRM",
    preco: "149,90",
    dia: "5,00",
    para: "Para organizar as vendas",
    itens: ["Funil de vendas e inbox do WhatsApp", "Cadastro de pacientes e catálogo", "Marketing e relatórios", "400 créditos de IA por mês"],
  },
  {
    nome: "Lumia Completo",
    preco: "349,99",
    dia: "11,67",
    para: "Para rodar a clínica inteira",
    destaque: true,
    itens: ["Tudo do CRM", "Agenda, pacotes e sessões", "Financeiro, DRE e comissões", "Fichas, contratos e estoque"],
  },
];

const INCLUSO = ["14 dias grátis, sem cartão", "1 número de WhatsApp incluso","Sem taxa de implantação", "Sem fidelidade"];

export default function Preco() {
  return (
    <section id="precos" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      {/* navbar, rodapé e links antigos apontam para /#planos */}
      <span id="planos" aria-hidden="true" className="block scroll-mt-24" />
      <div className="mx-auto max-w-[1600px]">
        <SectionHead title={<>Menos que um café por dia</>}>
          Um preço fechado por clínica, sem cobrar por profissional. Comece pelo CRM ou já vá de sistema completo.
        </SectionHead>

        <div className="grid gap-3 rounded-[28px] bg-[#183A51] p-3 text-white sm:p-4 lg:grid-cols-[1fr_1.4fr]">
          {/* resumo */}
          <div className="flex flex-col justify-between gap-8 p-4 sm:p-6">
            <div>
              <p className="text-[15px] text-white/60">A partir de</p>
              <p className="mt-1 text-[clamp(56px,7vw,96px)] font-semibold leading-none tracking-[-0.05em]">
                R$ 5<span className="text-[0.4em] font-medium tracking-normal text-white/70">/dia</span>
              </p>
              <p className="mt-3 text-[16px] text-white/70">R$ 149,90 por mês no Lumia CRM</p>
            </div>
            <ul className="space-y-2.5">
              {INCLUSO.map((i) => (
                <li key={i} className="flex items-center gap-2.5 text-[15px] text-white/85">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4CB794" strokeWidth="3" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
                  {i}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href={SIGNUP_URL} data-local="nova-preco" className="rounded-full bg-[#4CB794] px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#43a584]">
                Testar 14 dias grátis
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-local="nova-preco" className="rounded-full bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/15">
                Tirar dúvidas
              </a>
            </div>
          </div>

          {/* planos */}
          <div className="grid gap-3 sm:grid-cols-2">
            {PLANOS.map((p) => (
              <article key={p.nome} className={`flex flex-col rounded-[22px] p-6 ${p.destaque ? "bg-white text-[#183A51]" : "bg-white/[0.06] text-white"}`}>
                <h3 className="text-[20px] font-semibold">{p.nome}</h3>
                <p className={`mt-1 text-[14px] ${p.destaque ? "text-[#183A51]/60" : "text-white/60"}`}>{p.para}</p>
                <p className="mt-6 text-[40px] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                  <span className="text-[18px] font-medium tracking-normal">R$ </span>
                  {p.preco}
                  <span className={`text-[15px] font-medium tracking-normal ${p.destaque ? "text-[#183A51]/55" : "text-white/55"}`}>/mês</span>
                </p>
                <p className={`mt-1 text-[14px] ${p.destaque ? "text-[#183A51]/55" : "text-white/55"}`}>≈ R$ {p.dia} por dia</p>
                <ul className="mt-6 space-y-2.5">
                  {p.itens.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-[15px]">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4CB794" strokeWidth="3" className="mt-1 shrink-0" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-3 px-2 text-[13px] text-[#183A51]/50">
          Número de WhatsApp adicional: R$ 49,90/mês. Taxas de pagamento do Lumia Checkout são cobradas só quando você recebe.
        </p>
      </div>
    </section>
  );
}
