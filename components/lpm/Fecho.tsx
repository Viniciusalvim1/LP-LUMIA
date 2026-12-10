"use client";

import { useState } from "react";
import { SIGNUP_URL } from "@/components/nova/links";
import { IconeWhats } from "@/components/lpv/HeroDepoimento";
import { whatsDepoimento } from "@/components/lpv/whats";
import { OFERTA, type Historia } from "@/components/lpv2/historias";

// Fecho: o conselho do fim do vídeo, a oferta e as 4 perguntas do roteiro de
// qualificação do WhatsApp (opcionais). As respostas vão na mensagem.
const PERGUNTAS = [
  { id: "quem", rotulo: "Você é", opcoes: ["Dona(o) ou gestora(o)", "Trabalho na clínica", "Autônoma(o)"] },
  { id: "hoje", rotulo: "Hoje vocês organizam a clínica com", opcoes: ["Papel e WhatsApp", "Planilha", "Outro sistema"] },
  { id: "dor", rotulo: "O maior problema hoje é", opcoes: ["Faltas e confirmações", "Financeiro", "Leads se perdendo", "Equipe sobrecarregada"] },
  { id: "quando", rotulo: "Quer começar", opcoes: ["Esta semana", "Este mês", "Só pesquisando"] },
] as const;

const OFERTAS = [OFERTA.teste, OFERTA.desconto, OFERTA.migracao, "Sem fidelidade e sem taxa de implantação"];

export default function Fecho({ h }: { h: Historia }) {
  const [resp, setResp] = useState<Record<string, string>>({});
  const linhas = PERGUNTAS.filter((p) => resp[p.id]).map((p) => `${p.rotulo}: ${resp[p.id]}`);

  return (
    <section id="falar" className="scroll-mt-4 bg-[#0d1f2d] px-4 py-12 text-white lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1180px] lg:grid lg:grid-cols-[1fr_480px] lg:items-start lg:gap-16">
      <div>
      <figure className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={h.poster} alt={h.nome} className="h-[72px] w-[72px] shrink-0 rounded-2xl object-cover object-[50%_20%] lg:h-[96px] lg:w-[96px]" />
        <div>
          <blockquote className="text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] lg:text-[20px]">“{h.conselho.fala}”</blockquote>
          <figcaption className="mt-1 text-[12.5px] text-white/55">{h.nome}</figcaption>
        </div>
      </figure>

      <h2 className="mt-8 text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] lg:text-[46px] lg:leading-[1.04] lg:tracking-[-0.045em]">{h.conselho.titulo}</h2>
      <p className="mt-3 text-[15px] leading-[1.55] text-white/70 lg:mt-5 lg:text-[17px]">{h.conselho.texto}</p>

      <ul className="mt-6 space-y-2.5 lg:mt-8 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
        {OFERTAS.map((o) => (
          <li key={o} className="flex items-start gap-3 text-[15px] leading-[1.4] text-white/90">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4CB794]">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            {o}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center gap-3.5 rounded-2xl bg-[#4CB794]/15 p-4 ring-1 ring-[#4CB794]/40">
        <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full bg-[#4CB794] leading-none text-white">
          <span className="text-[17px] font-bold">40</span>
          <span className="text-[9px] font-semibold uppercase">dias</span>
        </span>
        <p className="text-[14.5px] leading-[1.45] text-white/90">
          <strong className="font-semibold text-white">Garantia de 40 dias.</strong> Se a Lumia não fizer sentido para a sua clínica, devolvemos o seu dinheiro.
        </p>
      </div>

      </div>

      <div>
      <div className="mt-8 rounded-[22px] bg-white/[0.06] p-4 ring-1 ring-white/10 lg:mt-0 lg:p-7">
        <p className="text-[14px] font-semibold">Para o especialista já chegar preparado</p>
        <p className="text-[12.5px] text-white/50">Opcional: toque nas respostas</p>
        <div className="mt-4 space-y-4">
          {PERGUNTAS.map((p) => (
            <fieldset key={p.id}>
              <legend className="text-[12.5px] text-white/60">{p.rotulo}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.opcoes.map((o) => {
                  const on = resp[p.id] === o;
                  return (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setResp((r) => ({ ...r, [p.id]: on ? "" : o }))}
                      className={`min-h-[40px] rounded-full px-3.5 text-[14px] font-medium transition-colors ${on ? "bg-[#4CB794] text-white" : "bg-white/10 text-white/85 lg:hover:bg-white/15"}`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <a
          href={whatsDepoimento(h, linhas)}
          target="_blank"
          rel="noopener noreferrer"
          data-local={`lpm-${h.slug}-fecho`}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#4CB794] px-5 py-4 text-[16px] font-semibold text-white shadow-[0_14px_40px_-12px_rgba(76,183,148,0.7)] active:scale-[0.98]"
        >
          <IconeWhats />
          Quero ver na minha clínica
        </a>
      </div>

      <p className="mt-5 text-center text-[13.5px] text-white/55">
        Prefere ir sozinha(o)?{" "}
        <a href={SIGNUP_URL} data-local={`lpm-${h.slug}-fecho`} className="font-semibold text-white underline decoration-white/30 underline-offset-4">
          Criar a conta e testar 7 dias grátis
        </a>
      </p>
      </div>
      </div>
    </section>
  );
}
