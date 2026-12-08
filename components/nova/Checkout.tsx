import SectionHead from "./SectionHead";

// Seção Lumia Checkout: cobrança pelo sistema, sem taxa da Lumia.
// Taxas de cartão = tabela Netcred (MDR + antecipação estimada) enviada em 12/2026.
// A Lumia não soma nada: remuneração de plataforma = R$ 0 (plano-checkout-netcred.md).
const TAXAS: [parcelas: number, mdr: number, antecipacao: number][] = [
  [1, 1.89, 1.44], [2, 2.29, 2.19], [3, 2.29, 2.93], [4, 2.29, 3.68], [5, 2.29, 4.42], [6, 2.29, 5.17],
  [7, 2.76, 5.91], [8, 2.76, 6.66], [9, 2.76, 7.4], [10, 2.76, 8.15], [11, 2.76, 8.89], [12, 2.76, 9.64],
  [13, 2.99, 10.38], [14, 2.99, 11.13], [15, 2.99, 11.87], [16, 2.99, 12.62], [17, 2.99, 13.36], [18, 2.99, 14.11],
];

const FAIXAS = [
  { rotulo: "À vista", mdr: 1.89 },
  { rotulo: "2x a 6x", mdr: 2.29 },
  { rotulo: "7x a 12x", mdr: 2.76 },
  { rotulo: "13x a 18x", mdr: 2.99 },
];

const pct = (n: number) => `${n.toFixed(2).replace(".", ",")}%`;

const PASSOS = [
  { t: "A cobrança sai pelo WhatsApp", d: "Link de pagamento ou Pix direto da parcela da venda." },
  { t: "A paciente paga", d: "Pix, boleto ou cartão em até 18x." },
  { t: "A baixa é automática", d: "A parcela fica paga no financeiro, sem conferir extrato." },
  { t: "O dinheiro cai na sua conta", d: "Pix em D+1, boleto em D+2 e cartão em D+30, ou antes com antecipação." },
];

export default function Checkout() {
  return (
    <section id="checkout" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <SectionHead title={<>A paciente paga. A Lumia dá a baixa.</>}>
          Com o Lumia Checkout, a clínica cobra pelo próprio sistema. A Lumia não cobra nenhuma taxa sobre os seus
          recebimentos: você paga só a tarifa da Netcred, nossa parceira de pagamentos.
        </SectionHead>

        <div className="grid gap-3 lg:grid-cols-12">
          {/* fluxo */}
          <article className="flex flex-col rounded-[28px] bg-[#183A51] p-6 text-white sm:p-8 lg:col-span-5">
            <p className="text-[15px] text-white/60">Lumia Checkout</p>
            <p className="mt-2 text-[clamp(44px,5vw,64px)] font-semibold leading-none tracking-[-0.05em]">
              R$ 0<span className="ml-2 text-[18px] font-medium tracking-normal text-white/60">de taxa da Lumia</span>
            </p>
            <ol className="mt-8 space-y-5">
              {PASSOS.map((p, i) => (
                <li key={p.t} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4CB794] text-[14px] font-semibold">{i + 1}</span>
                  <span>
                    <span className="block text-[17px] font-semibold">{p.t}</span>
                    <span className="block text-[15px] leading-[1.5] text-white/65">{p.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </article>

          {/* taxas */}
          <article className="flex flex-col rounded-[28px] bg-[#F3F6F8] p-5 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#183A51] sm:text-[26px]">Taxas no cartão</h3>
              <p className="text-[14px] text-[#183A51]/55">Tarifa Netcred, sem acréscimo da Lumia</p>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {FAIXAS.map((f) => (
                <li key={f.rotulo} className="rounded-[18px] bg-white p-4">
                  <span className="block text-[13px] text-[#183A51]/55">{f.rotulo}</span>
                  <span className="mt-1 block text-[28px] font-semibold tracking-[-0.03em] text-[#183A51] tabular-nums">{pct(f.mdr)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[14px] leading-[1.55] text-[#183A51]/60">
              O cartão cai em D+30. Quer receber antes? Com a antecipação automática, o valor chega em poucos dias, com o
              custo da antecipação somado à taxa.
            </p>

            <details className="group mt-5 rounded-[18px] bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[15px] font-semibold text-[#183A51]">
                Ver todas as parcelas, com e sem antecipação
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="transition-transform group-open:rotate-180" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </summary>
              <div className="overflow-x-auto px-3 pb-4">
                <table className="w-full min-w-[420px] text-[14px] tabular-nums">
                  <thead>
                    <tr className="text-left text-[13px] text-[#183A51]/55">
                      <th scope="col" className="px-2 py-2 font-medium">Parcelas</th>
                      <th scope="col" className="px-2 py-2 text-right font-medium">Taxa (D+30)</th>
                      <th scope="col" className="px-2 py-2 text-right font-medium">Antecipação</th>
                      <th scope="col" className="px-2 py-2 text-right font-medium">Total antecipando</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TAXAS.map(([n, mdr, ant]) => (
                      <tr key={n} className="border-t border-[#183A51]/8 text-[#183A51]">
                        <th scope="row" className="px-2 py-2 text-left font-medium">{n}x</th>
                        <td className="px-2 py-2 text-right">{pct(mdr)}</td>
                        <td className="px-2 py-2 text-right text-[#183A51]/60">{pct(ant)}</td>
                        <td className="px-2 py-2 text-right font-semibold">{pct(mdr + ant)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="px-2 pt-3 text-[12px] text-[#183A51]/50">
                  Valores estimados da antecipação automática. A antecipação depende de aprovação da Netcred para cada clínica.
                </p>
              </div>
            </details>

            <div className="mt-5 grid grid-cols-3 gap-2 lg:mt-auto lg:pt-5">
              {[
                ["Pix", "D+1"],
                ["Boleto", "D+2"],
                ["Cartão", "D+30"],
              ].map(([meio, prazo]) => (
                <div key={meio} className="rounded-[18px] border border-[#183A51]/10 p-4">
                  <span className="block text-[13px] text-[#183A51]/55">{meio} cai em</span>
                  <span className="mt-1 block text-[22px] font-semibold tracking-[-0.02em] text-[#183A51]">{prazo}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
