"use client";

import { useEffect, useRef } from "react";
import { blocos, type BlocoId } from "@/content/lp-depoimentos";
import SectionHead from "@/components/nova/SectionHead";

// O sistema inteiro em 4 momentos da clínica, do lead do anúncio à nota
// fiscal. Cada bloco tem o vídeo real da tela (toca só quando aparece) e
// diz o que sai da rotina. Os blocos que o depoente citou no vídeo ganham
// o selo "citado por <nome>".
export default function SistemaInteiro({ citados, nomeCurto }: { citados: BlocoId[]; nomeCurto: string }) {
  return (
    <section id="sistema" className="scroll-mt-24 px-3 py-24 sm:px-4 sm:py-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <SectionHead title={<>Do anúncio à nota fiscal, num sistema só</>}>
          A Lumia não é um app de agenda com extras. É a clínica inteira: vender, atender, receber e fechar o mês, tudo
          conversando entre si.
        </SectionHead>

        <ol className="grid gap-3 px-0 sm:px-2 lg:grid-cols-2">
          {blocos.map((b, i) => (
            <li key={b.id} className="flex flex-col overflow-hidden rounded-[28px] bg-[#F3F6F8]">
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#183A51] px-3 py-1 text-[12px] font-semibold text-white">
                    {i + 1}. {b.momento}
                  </span>
                  {citados.includes(b.id) && (
                    <span className="rounded-full bg-[#4CB794]/15 px-3 py-1 text-[12px] font-semibold text-[#2f8a6c]">
                      Citado por {nomeCurto}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-[clamp(22px,2.2vw,30px)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#183A51]">{b.titulo}</h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#183A51]/65">{b.texto}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {b.itens.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-[14.5px] leading-[1.4] text-[#183A51]/85">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4CB794" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[13.5px] text-[#183A51]/55">
                  <span className="font-semibold text-[#c0533f]">Sai da rotina:</span> {b.sai}
                </p>
              </div>
              <div className="mt-auto px-3 pb-3">
                <VideoTela video={b.video} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function VideoTela({ video }: { video: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) void v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="overflow-hidden rounded-[20px] bg-white ring-1 ring-[#183A51]/10">
      <video
        ref={ref}
        className="block aspect-[16/10] w-full object-cover object-top"
        muted
        loop
        playsInline
        preload="none"
        poster={`/videos/${video}-poster.jpg`}
        aria-hidden="true"
      >
        <source src={`/videos/${video}.webm`} type="video/webm" />
        <source src={`/videos/${video}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}
