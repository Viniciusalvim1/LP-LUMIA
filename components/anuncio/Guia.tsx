import Image from "next/image";
import { lpFounder } from "@/content/lp";

// LP de anúncio, seção 4 (StoryBrand: o guia = empatia + autoridade). Foto real
// do fundador e a fala dele (content/lp.ts, a mesma da LP atual), mais os sinais
// de confiança que não dependem da fala.
const SINAIS = [
  { valor: "+100", texto: "clínicas usando todos os dias" },
  { valor: "Meta", texto: "Business Partner oficial" },
  { valor: "Netcred", texto: "parceira de pagamentos" },
];

export default function Guia() {
  return (
    <section id="quem-somos" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto grid max-w-[1600px] gap-3 lg:grid-cols-12">
        <div className="relative aspect-square overflow-hidden rounded-[28px] bg-[#0d1f2d] sm:aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[560px]">
          {lpFounder.photo && (
            <Image
              src={lpFounder.photo}
              alt={`${lpFounder.name}, ${lpFounder.role.toLowerCase()}`}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_25%]"
            />
          )}
          <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(13,31,45,0.85),transparent)] p-6 pt-20 sm:p-8 sm:pt-24">
            <p className="text-[22px] font-semibold text-white">{lpFounder.name}</p>
            <p className="text-[15px] text-white/70">{lpFounder.role}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-10 rounded-[28px] bg-[#F4EDE4] p-6 sm:p-10 lg:col-span-7 lg:p-14">
          <div>
            <h2 className="text-[clamp(30px,3.6vw,52px)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#183A51]">
              {lpFounder.headline}
            </h2>
            <blockquote className="mt-6 text-[17px] leading-[1.65] text-[#183A51]/75 sm:text-[19px]">
              “{lpFounder.quote}”
            </blockquote>
            <ul className="mt-6 flex flex-wrap gap-2">
              {lpFounder.credentials.map((c) => (
                <li key={c} className="rounded-full bg-white/70 px-3 py-1.5 text-[13px] font-semibold text-[#183A51]/75">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid gap-3 sm:grid-cols-3">
            {SINAIS.map((s) => (
              <li key={s.valor} className="rounded-[20px] bg-white p-5">
                <p className="text-[28px] font-semibold tracking-[-0.03em] text-[#183A51]">{s.valor}</p>
                <p className="mt-1 text-[14px] leading-[1.4] text-[#183A51]/60">{s.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
