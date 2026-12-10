"use client";

import { useState } from "react";
import { whatsDepoimento } from "./whats";
import { IconeWhats } from "./HeroDepoimento";

// Antes do WhatsApp, 3 perguntas de um toque (modelo da Clínica Experts, sem
// formulário). Nenhuma é obrigatória: as respostas só entram na mensagem para
// o comercial já chegar sabendo com quem fala.
const PERGUNTAS = [
  { id: "tipo", rotulo: "Sua clínica é de", opcoes: ["Estética", "Laser", "Emagrecimento", "Consultório médico", "Outra"] },
  { id: "equipe", rotulo: "Quantas pessoas trabalham nela", opcoes: ["Só eu", "2 a 5", "6 a 15", "Mais de 15"] },
  { id: "hoje", rotulo: "Hoje vocês organizam a clínica com", opcoes: ["Caderno e WhatsApp", "Planilha", "Outro sistema", "Ainda vou abrir"] },
] as const;

export default function FalarWhats({ d }: { d: { nomeCurto: string; artigo: "o" | "a" } }) {
  const [resp, setResp] = useState<Record<string, string>>({});

  const linhas = PERGUNTAS.filter((p) => resp[p.id]).map((p) => `${p.rotulo}: ${resp[p.id]}`);
  const href = whatsDepoimento(d, linhas);

  return (
    <section id="falar" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px] rounded-[28px] bg-[#183A51] px-5 py-14 sm:rounded-[36px] sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[760px]">
          <h2 className="text-[clamp(30px,4vw,52px)] font-semibold leading-[1.05] tracking-[-0.04em] text-white">
            Veja a Lumia com os dados da sua clínica
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-white/70">
            Toque nas respostas que valem para você e chame no WhatsApp. Um especialista mostra o sistema montado para o seu
            tipo de clínica, sem compromisso.
          </p>

          <div className="mt-10 space-y-7">
            {PERGUNTAS.map((p) => (
              <fieldset key={p.id}>
                <legend className="text-[14px] font-semibold text-white/85">{p.rotulo}</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.opcoes.map((o) => {
                    const ativo = resp[p.id] === o;
                    return (
                      <button
                        key={o}
                        type="button"
                        aria-pressed={ativo}
                        onClick={() => setResp((r) => ({ ...r, [p.id]: ativo ? "" : o }))}
                        className={`rounded-full px-4 py-2.5 text-[14.5px] font-medium transition ${
                          ativo ? "bg-[#4CB794] text-white" : "bg-white/10 text-white/85 ring-1 ring-white/15 hover:bg-white/15"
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
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-local="lpv-qualifica"
            className="mt-10 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-[17px] font-semibold text-[#0d2b1d] transition-transform hover:-translate-y-0.5 sm:w-auto sm:inline-flex"
          >
            <IconeWhats />
            Chamar no WhatsApp
          </a>
          <p className="mt-3 text-[13px] text-white/50">Sem fidelidade: se não fizer sentido, é só cancelar.</p>
        </div>
      </div>
    </section>
  );
}
