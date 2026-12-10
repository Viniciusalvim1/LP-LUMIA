import type { Historia } from "./historias";

// A virada, nas palavras de quem dá o depoimento: cada linha é um "antes" que
// a leitora acabou de marcar, o "agora" que a Lumia entrega e a frase do vídeo
// que prova.
export default function AntesAgora({ h }: { h: Historia }) {
  return (
    <section id="virada" className="scroll-mt-24 px-3 py-24 sm:px-4 sm:py-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1240px] px-2">
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#4CB794]">Depois da Lumia</p>
        <h2 className="mt-3 max-w-[820px] text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.03] tracking-[-0.045em] text-[#183A51]">
          O que mudou, nas palavras {h.pronome === "ele" ? "dele" : "dela"}
        </h2>

        <ol className="mt-12 space-y-4">
          {h.antesAgora.linhas.map((l) => (
            <li key={l.tema} className="overflow-hidden rounded-[28px] ring-1 ring-[#183A51]/10">
              <div className="grid md:grid-cols-2">
                <div className="bg-[#F3F6F8] p-6 sm:p-8">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#c0533f]">Antes · {l.tema}</p>
                  <p className="mt-3 text-[19px] leading-[1.4] text-[#183A51]/55 line-through decoration-[#c0533f]/50 decoration-2 sm:text-[21px]">{l.antes}</p>
                </div>
                <div className="relative bg-white p-6 sm:p-8">
                  <span aria-hidden="true" className="absolute -left-5 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#4CB794] text-white shadow-lg md:flex">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2f8a6c]">Agora</p>
                  <p className="mt-3 text-[19px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#183A51] sm:text-[21px]">{l.agora}</p>
                </div>
              </div>
              <figure className="flex items-center gap-4 border-t border-[#183A51]/10 bg-[#0d1f2d] px-6 py-4 sm:px-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.poster} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover object-[50%_25%]" />
                <blockquote className="text-[15px] leading-[1.45] text-[#7FE0BF] sm:text-[17px]">“{l.fala}”</blockquote>
              </figure>
            </li>
          ))}
        </ol>

        <figure className="mx-auto mt-16 max-w-[900px] text-center">
          <blockquote className="text-[clamp(26px,3.4vw,44px)] font-semibold leading-[1.15] tracking-[-0.035em] text-[#183A51]">
            “{h.antesAgora.frase}”
          </blockquote>
          <figcaption className="mt-4 text-[15px] text-[#183A51]/55">{h.nome}</figcaption>
        </figure>
      </div>
    </section>
  );
}
