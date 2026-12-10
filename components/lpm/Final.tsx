import VideoDepoimento from "@/components/lpv/VideoDepoimento";
import { depoentes } from "@/content/lp-depoimentos";
import type { Historia } from "@/components/lpv2/historias";

// Outros depoimentos (deslizar) e dúvidas em sanfona. As dúvidas são só as
// que travam quem chega do anúncio; nada de preço aqui (vai no WhatsApp).
const DUVIDAS = [
  {
    p: "Já uso outro sistema. Vou perder meus dados?",
    r: "Não. A nossa equipe faz a migração dos seus pacientes, da agenda e do financeiro. Você não começa do zero.",
  },
  {
    p: "Como funciona o teste e a garantia?",
    r: "Você testa a Lumia por 7 dias grátis. Se continuar, paga metade no primeiro mês. E se em até 40 dias não fizer sentido para a sua clínica, devolvemos o seu dinheiro.",
  },
  {
    p: "Tem fidelidade ou taxa de implantação?",
    r: "Não. Sem fidelidade, sem multa e sem taxa de implantação.",
  },
  {
    p: "Minha equipe vai conseguir usar?",
    r: "Sim. Um especialista configura a Lumia com você e treina a equipe. E quando surgir uma dúvida, o suporte responde pelo WhatsApp.",
  },
];

export default function Final({ h }: { h: Historia }) {
  const outros = depoentes.filter((o) => o.slug !== h.slug);
  return (
    <>
      <section className="py-12 lg:py-24">
        <div className="mx-auto max-w-[1180px] px-4 lg:px-8">
          <h2 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#183A51] lg:text-[48px] lg:tracking-[-0.045em]">
            Não é só {h.artigo} {h.nomeCurto}
          </h2>
          <p className="mt-2 text-[14.5px] text-[#183A51]/60">Outras clínicas, com as próprias palavras. Toque para ouvir.</p>
        </div>
        <div className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] lg:mx-auto lg:mt-10 lg:grid lg:max-w-[1180px] lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-8 [&::-webkit-scrollbar]:hidden">
          {outros.map((o) => (
            <figure key={o.slug} className="w-[70%] shrink-0 snap-start lg:w-auto">
              <VideoDepoimento src={o.video} poster={o.poster} nome={o.nome} legendado={false} formato="retrato" local={`lpm-${h.slug}-outros`} />
              <blockquote className="mt-3 text-[15px] font-semibold leading-[1.35] text-[#183A51]">“{o.fraseCard}”</blockquote>
              <figcaption className="mt-1 text-[12.5px] text-[#183A51]/55">
                {o.nome} · {o.papel}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="px-4 pb-14 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-[820px]">
        <h2 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#183A51] lg:text-[40px] lg:tracking-[-0.04em]">Dúvidas comuns</h2>
        <div className="mt-5 divide-y divide-[#183A51]/10 overflow-hidden rounded-[22px] bg-[#F3F6F8]">
          {DUVIDAS.map((d) => (
            <details key={d.p} className="group px-4">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-[15.5px] font-semibold leading-[1.3] text-[#183A51] [&::-webkit-details-marker]:hidden">
                {d.p}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#183A51] transition-transform group-open:rotate-45">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="pb-4 text-[14.5px] leading-[1.55] text-[#183A51]/70">{d.r}</p>
            </details>
          ))}
        </div>
        </div>
      </section>

      <footer className="bg-[#0d1f2d] px-4 pb-28 pt-8 lg:pb-10 text-center text-[12px] text-white/45">
        <p>Lumia · Sistema de gestão para clínicas</p>
        <p className="mt-1">© {new Date().getFullYear()} Lumia. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}
