"use client";

import { useState } from "react";

import type { Historia } from "./historias";

// Identificação: a rotina de antes de quem dá o depoimento, em situações que
// a dona de clínica vive. Ela toca no que acontece na clínica dela e a página
// responde com o quanto ela está parecida com aquele "antes".
function veredito(n: number, r: Historia["reconhece"]) {
  if (n === 0) return { titulo: "Toque no que acontece na sua clínica hoje.", texto: "" };
  if (n <= 2)
    return {
      titulo: "Já é tempo da sua equipe indo embora em tarefa de sistema.",
      texto: "Cada uma dessas situações tem solução na Lumia.",
    };
  if (n <= 4)
    return {
      titulo: `Você está onde ${r.quemAntes} estava antes da Lumia.`,
      texto: "Veja abaixo o que mudou.",
    };
  return { titulo: "Sua clínica funciona apesar da gestão, não por causa dela.", texto: r.vereditoAlto };
}

export default function Reconhece({ h }: { h: Historia }) {
  const r = h.reconhece;
  const SITUACOES = r.situacoes;
  const [marcados, setMarcados] = useState<number[]>([]);
  const v = veredito(marcados.length, r);

  const alternar = (i: number) => setMarcados((m) => (m.includes(i) ? m.filter((x) => x !== i) : [...m, i]));

  return (
    <section id="reconhece" className="scroll-mt-24 px-3 py-24 sm:px-4 sm:py-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1240px] px-2">
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#4CB794]">Antes da Lumia</p>
        <h2 className="mt-3 max-w-[820px] text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.03] tracking-[-0.045em] text-[#183A51]">
          {r.titulo} <span className="text-[#183A51]/40">{r.pergunta}</span>
        </h2>
        <p className="mt-4 text-[17px] text-[#183A51]/60">Toque em tudo o que acontece na sua clínica hoje.</p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SITUACOES.map((s, i) => {
            const on = marcados.includes(i);
            return (
              <li key={s.titulo}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => alternar(i)}
                  className={`group flex h-full w-full flex-col rounded-[24px] p-6 text-left transition duration-200 sm:p-7 ${
                    on ? "bg-[#183A51] text-white shadow-[0_24px_50px_-24px_rgba(24,58,81,0.8)]" : "bg-[#F3F6F8] text-[#183A51] hover:bg-[#EAF0F3]"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ring-2 transition ${
                      on ? "bg-[#4CB794] ring-[#4CB794]" : "ring-[#183A51]/20 group-hover:ring-[#183A51]/40"
                    }`}
                  >
                    {on && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </span>
                  <span className="mt-5 block text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-[22px]">{s.titulo}</span>
                  <span className={`mt-2 block text-[15px] leading-[1.55] ${on ? "text-white/70" : "text-[#183A51]/60"}`}>{s.texto}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* veredito: muda a cada toque */}
        <div
          aria-live="polite"
          className={`mt-4 flex flex-col gap-4 rounded-[24px] p-6 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${
            marcados.length >= 3 ? "bg-[#4CB794] text-white" : "bg-[#F3F6F8] text-[#183A51]"
          }`}
        >
          <div className="flex items-center gap-5">
            <span className="shrink-0 text-[40px] font-semibold leading-none tracking-[-0.04em]">
              {marcados.length}
              <span className="text-[20px] opacity-60">/{SITUACOES.length}</span>
            </span>
            <div>
              <p className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] sm:text-[20px]">{v.titulo}</p>
              {v.texto && <p className="mt-1 text-[15px] opacity-80">{v.texto}</p>}
            </div>
          </div>
          {marcados.length > 0 && (
            <a
              href="#virada"
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold ${
                marcados.length >= 3 ? "bg-white text-[#183A51]" : "bg-[#183A51] text-white"
              }`}
            >
              {r.botao}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
