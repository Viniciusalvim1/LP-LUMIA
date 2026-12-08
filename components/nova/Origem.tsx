"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { lpFounder } from "@/content/lp";

// História do sistema: de onde veio a Lumia, na voz do Dr. Alexandre.
// A foto fica presa à esquerda enquanto a frase acende palavra por palavra
// conforme a pessoa rola (sem prender a página, só acompanha a leitura).

// Números do banco (pacientes, sessões e vendas registrados na Lumia,
// incluindo histórico migrado), arredondados para baixo.
const NUMEROS = [
  { v: "+60 mil", l: "pacientes cadastrados" },
  { v: "+190 mil", l: "sessões realizadas" },
  { v: "+R$ 22 mi", l: "em vendas registradas" },
];

const FRASE =
  "Testei um sistema atrás do outro e todos tinham o mesmo defeito: foram feitos por gente de tecnologia olhando de fora. A Lumia nasceu da minha própria operação.";

export default function Origem() {
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  // versão curta: só trechos literais do depoimento do Dr. Alexandre
  const words = FRASE.split(" ");

  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    const acende = (p: number) => {
      const total = wordRefs.current.length;
      wordRefs.current.forEach((w, i) => {
        if (!w) return;
        // cada palavra leva ~3 "passos" para acender; em p=1 até a última está acesa
        const local = Math.max(0, Math.min(1, (p * (total + 3) - i) / 3));
        w.style.opacity = String(0.18 + local * 0.82);
      });
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      acende(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 quando o topo da frase entra a 80% da tela; 1 quando o fim dela passa de 45%
      const inicio = vh * 0.8;
      const fim = vh * 0.45;
      const p = (inicio - r.top) / (inicio - fim + r.height);
      acende(Math.max(0, Math.min(1, p)));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="sobre" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto grid max-w-[1600px] gap-10 rounded-[28px] bg-[#F3F6F8] p-5 sm:rounded-[36px] sm:p-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-16 lg:p-14">
        {/* retrato, preso enquanto a frase rola */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-[24px] shadow-[0_24px_60px_rgba(24,58,81,0.18)] lg:max-w-none">
            {lpFounder.photo && (
              <Image
                src={lpFounder.photo}
                alt={`Retrato de ${lpFounder.name}`}
                fill
                sizes="(min-width: 1024px) 420px, 300px"
                className="object-cover"
              />
            )}
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-[#183A51] backdrop-blur">
              {lpFounder.role}
            </span>
          </div>
          <p className="mt-5 text-center text-[22px] font-semibold tracking-[-0.02em] text-[#183A51] lg:text-left">{lpFounder.name}</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
            {lpFounder.credentials.map((c) => (
              <li key={c} className="rounded-full bg-white px-3 py-1.5 text-[13px] text-[#183A51]/70">
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* história */}
        <div className="flex flex-col">
          <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#4CB794]">De onde veio a Lumia</p>
          <h2 className="mt-3 text-[clamp(30px,4vw,56px)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#183A51]">
            {lpFounder.headline}
          </h2>

          <blockquote className="mt-8">
            <span aria-hidden="true" className="block text-[80px] leading-[0.5] text-[#4CB794]">“</span>
            <p ref={quoteRef} className="mt-2 text-[clamp(22px,2.4vw,34px)] font-medium leading-[1.35] tracking-[-0.02em] text-[#183A51]">
              {words.map((w, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    wordRefs.current[i] = el;
                  }}
                  className="transition-opacity duration-200"
                  style={{ opacity: 0.18 }}
                >
                  {w}{" "}
                </span>
              ))}
            </p>
          </blockquote>


          <dl className="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-auto lg:pt-12">
            {NUMEROS.map((n) => (
              <div key={n.l} className="flex flex-col-reverse rounded-[20px] bg-white p-5">
                <dt className="mt-2 text-[14px] text-[#183A51]/60">{n.l}</dt>
                <dd className="text-[32px] font-semibold leading-none tracking-[-0.04em] text-[#183A51] tabular-nums">{n.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
