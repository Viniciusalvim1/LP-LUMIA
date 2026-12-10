"use client";

import { useState } from "react";
import type { Historia } from "@/components/lpv2/historias";

// Espelho do "antes" em lista de toque: linhas compactas, um polegar marca o
// que acontece na clínica dela e o veredito muda logo abaixo.
function veredito(n: number, r: Historia["reconhece"]) {
  if (n === 0) return null;
  if (n <= 2) return { titulo: "Já é tempo da sua equipe indo embora em tarefa de sistema.", texto: "Cada uma dessas situações tem solução na Lumia." };
  if (n <= 4) return { titulo: `Você está onde ${r.quemAntes} estava antes da Lumia.`, texto: "Veja abaixo o que mudou." };
  return { titulo: "Sua clínica funciona apesar da gestão, não por causa dela.", texto: r.vereditoAlto };
}

export default function Reconhece({ h }: { h: Historia }) {
  const r = h.reconhece;
  const [marcados, setMarcados] = useState<number[]>([]);
  const v = veredito(marcados.length, r);
  const alternar = (i: number) => setMarcados((m) => (m.includes(i) ? m.filter((x) => x !== i) : [...m, i]));

  return (
    <section id="reconhece" className="scroll-mt-4 px-4 py-12 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1180px]">
      <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#4CB794] lg:text-[13px]">Antes da Lumia</p>
      <h2 className="mt-2 text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#183A51] lg:max-w-[820px] lg:text-[48px] lg:leading-[1.04] lg:tracking-[-0.045em]">
        {r.titulo} <span className="text-[#183A51]/45">{r.pergunta}</span>
      </h2>
      <p className="mt-2 text-[14.5px] text-[#183A51]/60 lg:mt-4 lg:text-[17px]">Toque no que acontece na sua clínica hoje.</p>

      <ul className="mt-5 space-y-2 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-3 lg:space-y-0">
        {r.situacoes.map((s, i) => {
          const on = marcados.includes(i);
          return (
            <li key={s.titulo} className="lg:flex">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => alternar(i)}
                className={`flex w-full items-start gap-3 rounded-2xl p-4 text-left transition-colors lg:p-6 ${on ? "bg-[#183A51] text-white" : "bg-[#F3F6F8] text-[#183A51] lg:hover:bg-[#EAF0F3]"}`}
              >
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ring-2 ${on ? "bg-[#4CB794] ring-[#4CB794]" : "ring-[#183A51]/25"}`}>
                  {on && (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </span>
                <span>
                  <span className="block text-[16px] font-semibold leading-[1.25] tracking-[-0.01em] lg:text-[19px]">{s.titulo}</span>
                  <span className={`mt-1 block text-[13.5px] leading-[1.45] lg:mt-2 lg:text-[15px] ${on ? "text-white/70" : "text-[#183A51]/60"}`}>{s.texto}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite">
        {v && (
          <a href="#virada" className={`mt-3 block rounded-2xl p-4 lg:p-6 ${marcados.length >= 3 ? "bg-[#4CB794] text-white" : "bg-[#E8F5EF] text-[#183A51]"}`}>
            <span className="flex items-baseline gap-2">
              <span className="text-[26px] font-semibold leading-none tracking-[-0.04em]">{marcados.length}</span>
              <span className="text-[13px] opacity-70">de {r.situacoes.length}</span>
            </span>
            <span className="mt-2 block text-[16px] font-semibold leading-[1.3]">{v.titulo}</span>
            <span className="mt-1 flex items-center gap-1 text-[14px] opacity-85">
              {v.texto}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </span>
          </a>
        )}
      </div>
      </div>
    </section>
  );
}
