"use client";

import { useState } from "react";
import { SIGNUP_URL } from "@/components/nova/links";
import { IconeWhats } from "@/components/lpv/HeroDepoimento";
import { whatsDepoimento } from "@/components/lpv/whats";
import { OFERTA, type Historia } from "./historias";

// Fecho: o conselho do fim do vídeo vira a chamada, com a oferta (teste,
// desconto e garantia) e as perguntas de qualificação, opcionais, que entram
// na mensagem do WhatsApp para o comercial já chegar sabendo com quem fala.
// Mesmas perguntas do roteiro de qualificação do WhatsApp.
const PERGUNTAS = [
  { id: "quem", rotulo: "Você é", opcoes: ["Dona(o) ou gestora(o)", "Trabalho na clínica", "Profissional autônoma(o)"] },
  { id: "hoje", rotulo: "Hoje vocês organizam a clínica com", opcoes: ["Papel e WhatsApp", "Planilha", "Outro sistema"] },
  { id: "dor", rotulo: "O maior problema hoje é", opcoes: ["Faltas e confirmações", "Financeiro desorganizado", "Leads se perdendo", "Equipe sobrecarregada"] },
  { id: "quando", rotulo: "Quer começar", opcoes: ["Esta semana", "Este mês", "Só pesquisando"] },
] as const;

const RISCO = [OFERTA.teste, OFERTA.desconto, OFERTA.migracao, "Sem fidelidade e sem taxa de implantação"];

export default function Conselho({ h }: { h: Historia }) {
  const [resp, setResp] = useState<Record<string, string>>({});
  const linhas = PERGUNTAS.filter((p) => resp[p.id]).map((p) => `${p.rotulo}: ${resp[p.id]}`);

  return (
    <section id="falar" className="scroll-mt-24 px-3 sm:px-4" style={{ fontFamily: "var(--font-display)" }}>
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#0d1f2d] px-5 py-14 sm:rounded-[36px] sm:px-10 sm:py-20 lg:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_20%_40%,rgba(76,183,148,0.18),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[440px_1fr] lg:gap-16">
          {/* o conselho */}
          <figure className="relative self-start overflow-hidden rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={h.poster} alt={h.nome} className="aspect-[4/5] w-full object-cover object-[50%_20%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f2d] via-[#0d1f2d]/40 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <span aria-hidden="true" className="text-[64px] leading-[0.5] text-[#4CB794]">“</span>
              <blockquote className="mt-2 text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-white sm:text-[24px]">
                {h.conselho.fala}”
              </blockquote>
              <p className="mt-4 text-[14px] text-white/70">
                <span className="font-semibold text-[#7FE0BF]">{h.nome}</span> · {h.papel}
              </p>
            </figcaption>
          </figure>

          {/* a oferta */}
          <div>
            <h2 className="text-[clamp(32px,4vw,54px)] font-semibold leading-[1.04] tracking-[-0.045em] text-white">
              {h.conselho.titulo}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-white/70">
              {h.conselho.texto}
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {RISCO.map((r) => (
                <li key={r} className="flex items-start gap-3 text-[15.5px] leading-[1.4] text-white/85">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4CB794]">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                  </span>
                  {r}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-4 rounded-[20px] bg-[#4CB794]/15 p-4 ring-1 ring-[#4CB794]/40 sm:p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#4CB794] text-[15px] font-bold text-white">40</span>
              <p className="text-[15.5px] leading-[1.45] text-white/90">
                <strong className="font-semibold text-white">Garantia de 40 dias.</strong> Se a Lumia não fizer sentido para a sua clínica, devolvemos o seu dinheiro.
              </p>
            </div>

            <div className="mt-9 rounded-[24px] bg-white/[0.06] p-5 ring-1 ring-white/10 sm:p-7">
              <p className="text-[14px] font-semibold text-white">Para o especialista já chegar preparado (opcional)</p>
              <div className="mt-5 space-y-5">
                {PERGUNTAS.map((p) => (
                  <fieldset key={p.id}>
                    <legend className="text-[13px] text-white/60">{p.rotulo}</legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {p.opcoes.map((o) => {
                        const on = resp[p.id] === o;
                        return (
                          <button
                            key={o}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setResp((r) => ({ ...r, [p.id]: on ? "" : o }))}
                            className={`rounded-full px-3.5 py-2 text-[14px] font-medium transition ${
                              on ? "bg-[#4CB794] text-white" : "bg-white/10 text-white/80 hover:bg-white/15"
                            }`}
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
                data-local="lpv2-conselho"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#4CB794] px-7 py-4 text-[17px] font-semibold text-white shadow-[0_14px_40px_-12px_rgba(76,183,148,0.7)] transition-transform hover:-translate-y-0.5"
              >
                <IconeWhats />
                Quero ver a Lumia na minha clínica
              </a>
            </div>

            <p className="mt-5 text-[14px] text-white/55">
              {OFERTA.desconto}, em qualquer plano.{" "}
              <a href={SIGNUP_URL} data-local="lpv2-conselho" className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                Prefiro criar a conta e testar sozinho
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
