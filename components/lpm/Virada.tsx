import type { Historia } from "@/components/lpv2/historias";

// O número (quando existe) e o antes × agora, em cartões compactos de uma
// coluna. Cada cartão fecha com a frase literal do vídeo.
export default function Virada({ h }: { h: Historia }) {
  const c = h.conta;
  return (
    <>
      {c && (
        <section className="bg-[#183A51] px-4 py-12 text-white lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1180px] lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7FE0BF]">{c.chapeu}</p>
          <p className="mt-2 text-[72px] font-semibold leading-[0.9] tracking-[-0.06em] lg:text-[160px]">{c.numero}</p>
          <p className="mt-3 text-[16px] leading-[1.5] text-white/80 lg:text-[20px]">{c.legenda}</p>
          </div>
          <div>
          {c.quebra && (
            <ol className="mt-5 grid grid-cols-3 overflow-hidden rounded-2xl ring-1 ring-white/10 lg:mt-0">
              {c.quebra.map((x, i) => (
                <li key={x.t} className={`px-3 py-4 ${i === c.quebra!.length - 1 ? "bg-[#4CB794]" : "bg-white/[0.04]"}`}>
                  <p className="whitespace-nowrap text-[20px] font-semibold leading-none tracking-[-0.03em]">{x.v}</p>
                  <p className="mt-1.5 text-[12px] text-white/75">{x.t}</p>
                </li>
              ))}
            </ol>
          )}
          <p className="mt-5 text-[15px] leading-[1.6] text-white/70 lg:text-[17px]">{c.texto}</p>
          </div>
          </div>
        </section>
      )}

      <section id="virada" className="scroll-mt-4 px-4 py-12 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1180px]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#4CB794]">Depois da Lumia</p>
        <h2 className="mt-2 text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#183A51] lg:text-[48px] lg:tracking-[-0.045em]">
          O que mudou, nas palavras {h.pronome === "ele" ? "dele" : "dela"}
        </h2>

        <ol className="mt-6 space-y-3 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0">
          {h.antesAgora.linhas.map((l) => (
            <li key={l.tema} className="flex flex-col overflow-hidden rounded-[22px] ring-1 ring-[#183A51]/10">
              <div className="bg-[#F3F6F8] px-4 py-3.5 lg:px-6 lg:py-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#c0533f]">Antes · {l.tema}</p>
                <p className="mt-1 text-[14.5px] leading-[1.4] text-[#183A51]/55 line-through decoration-[#c0533f]/50">{l.antes}</p>
              </div>
              <div className="flex-1 bg-white px-4 py-3.5 lg:px-6 lg:py-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2f8a6c]">Agora</p>
                <p className="mt-1 text-[16.5px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#183A51] lg:text-[18px]">{l.agora}</p>
              </div>
              <figure className="flex items-start gap-3 bg-[#0d1f2d] px-4 py-3.5 lg:px-6 lg:py-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.poster} alt="" className="mt-0.5 h-8 w-8 shrink-0 rounded-full object-cover object-[50%_25%]" />
                <blockquote className="text-[14px] leading-[1.45] text-[#7FE0BF]">“{l.fala}”</blockquote>
              </figure>
            </li>
          ))}
        </ol>

        <figure className="mt-10 px-1 lg:mx-auto lg:mt-20 lg:max-w-[900px] lg:text-center">
          <span aria-hidden="true" className="block text-[56px] leading-[0.6] text-[#4CB794]">“</span>
          <blockquote className="mt-1 text-[22px] font-semibold leading-[1.25] tracking-[-0.025em] text-[#183A51] lg:text-[40px] lg:leading-[1.15] lg:tracking-[-0.035em]">{h.antesAgora.frase}”</blockquote>
          <figcaption className="mt-3 text-[13.5px] text-[#183A51]/55 lg:text-[15px]">{h.nome}</figcaption>
        </figure>
        </div>
      </section>
    </>
  );
}
