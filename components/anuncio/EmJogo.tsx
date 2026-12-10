import { SIGNUP_URL, WHATSAPP_URL } from "@/components/nova/links";

// LP de anúncio, seções 10 e 12 juntas (StoryBrand: o que está em jogo + chamada
// final). Sem alarme: diz o custo de continuar igual e devolve para a promessa.
const CUSTO = [
  "Mais um mês de horário vazio por falta sem aviso",
  "Leads do anúncio esfriando no direct",
  "Sessões de pacote que ninguém consegue conferir",
  "Fechar o mês sem saber quanto sobrou",
];

export default function EmJogo() {
  return (
    <section id="comecar" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto grid max-w-[1600px] gap-3 lg:grid-cols-12">
        <div className="rounded-[28px] bg-[#F4EDE4] p-6 sm:p-10 lg:col-span-5">
          <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#B8664A]">Se nada mudar</p>
          <ul className="mt-5 flex flex-col gap-3">
            {CUSTO.map((c) => (
              <li key={c} className="flex items-start gap-3 text-[17px] leading-[1.45] text-[#183A51]/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8664A]" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-10 rounded-[28px] bg-[#183A51] p-6 text-white sm:p-10 lg:col-span-7 lg:p-14">
          <div>
            <h2 className="text-[clamp(32px,4vw,60px)] font-semibold leading-[1.03] tracking-[-0.045em]">
              Clínica cheia, <span className="text-[#7FE0BF]">sem viver no WhatsApp</span>
            </h2>
            <p className="mt-5 max-w-[560px] text-[17px] leading-[1.6] text-white/75">
              Fale com a gente no WhatsApp e veja a Lumia funcionando com os dados de uma clínica como a sua. Se preferir,
              comece o teste grátis agora.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-local="lp-final"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[16px] font-semibold text-[#183A51] transition-transform hover:-translate-y-0.5"
            >
              Falar no WhatsApp
            </a>
            <a
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-local="lp-final"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-8 py-4 text-[16px] font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
            >
              Testar grátis por 7 dias
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
