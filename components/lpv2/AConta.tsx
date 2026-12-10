import type { Historia } from "./historias";

// O tamanho do problema em um número que saiu do vídeo (ex.: 10 mil
// confirmações em cerca de 5 meses ≈ 2.000/mês ≈ 90 por dia útil).
export default function AConta({ c }: { c: NonNullable<Historia["conta"]> }) {
  return (
    <section className="px-3 sm:px-4" style={{ fontFamily: "var(--font-display)" }}>
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#183A51] px-5 py-16 sm:rounded-[36px] sm:px-10 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_15%_50%,rgba(127,224,191,0.14),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#7FE0BF]">{c.chapeu}</p>
            <p className="mt-3 text-[clamp(84px,13vw,190px)] font-semibold leading-[0.9] tracking-[-0.06em] text-white">{c.numero}</p>
            <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-white/75 sm:text-[20px]">
              {c.legenda}
            </p>
          </div>

          <div>
            {c.quebra && (
            <ol className="grid grid-cols-3 gap-px overflow-hidden rounded-[22px] bg-white/10 ring-1 ring-white/10">
              {c.quebra.map((x, i) => (
                <li key={x.t} className={`px-4 py-6 sm:px-6 ${i === c.quebra!.length - 1 ? "bg-[#4CB794]" : "bg-[#183A51]"}`}>
                  <p className="whitespace-nowrap text-[clamp(22px,2.5vw,36px)] font-semibold leading-none tracking-[-0.04em] text-white">{x.v}</p>
                  <p className={`mt-2 text-[13px] sm:text-[14px] ${i === c.quebra!.length - 1 ? "text-white/90" : "text-white/60"}`}>{x.t}</p>
                </li>
              ))}
            </ol>
            )}
            <p className="mt-6 text-[16px] leading-[1.65] text-white/70 sm:text-[17px]">
              {c.texto}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
