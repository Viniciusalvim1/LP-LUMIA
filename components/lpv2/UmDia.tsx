"use client";

import { useEffect, useRef, useState } from "react";

// O sistema inteiro contado como um dia da clínica, do lembrete das 7h à nota
// fiscal. No computador, a tela real do sistema fica presa à esquerda e troca
// conforme a leitora rola os horários; no celular, cada horário traz a capa
// do seu vídeo (mais leve).
const PASSOS = [
  {
    hora: "07:00",
    titulo: "Os lembretes de amanhã já saíram",
    texto: "Cada paciente recebe a confirmação no WhatsApp e responde com um toque. A agenda se atualiza sozinha.",
    tag: "Agenda que confirma sozinha",
    video: "demos/agenda",
  },
  {
    hora: "09:40",
    titulo: "O lead do anúncio não ficou esperando",
    texto: "Os agentes de IA respondem no WhatsApp e no Instagram, tiram as dúvidas e passam a conversa para a equipe com tudo anotado no funil.",
    tag: "Funil + agentes de IA",
    video: "demos/funil",
  },
  {
    hora: "11:30",
    titulo: "Pacote vendido, sessões já na agenda",
    texto: "A venda gera de uma vez as sessões, o contrato com assinatura digital e as parcelas.",
    tag: "Pacotes e contratos",
    video: "demos/venda",
  },
  {
    hora: "11:32",
    titulo: "Pagou pelo Lumia Checkout",
    texto: "Link no WhatsApp com Pix, cartão em até 18x ou boleto. A parcela entra como paga no financeiro, sem conferir extrato.",
    tag: "Lumia Checkout",
    video: "demos/checkout",
  },
  {
    hora: "15:00",
    titulo: "Atendimento registrado no prontuário",
    texto: "Ficha, anamnese e fotos de antes e depois no histórico da paciente. O estoque baixa sozinho.",
    tag: "Prontuário e estoque",
    video: "demos/atendimento",
  },
  {
    hora: "19:00",
    titulo: "O dia já fechou",
    texto: "Receitas, comissões e DRE atualizados com o que aconteceu no dia, e a nota fiscal emitida automaticamente.",
    tag: "Financeiro + nota fiscal",
    video: "demos/financeiro",
  },
];

export default function UmDia({ texto }: { texto: string }) {
  const [ativo, setAtivo] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setAtivo(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const p = PASSOS[ativo];

  return (
    <section id="sistema" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1240px] px-2">
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#4CB794]">O sistema por trás da virada</p>
        <h2 className="mt-3 max-w-[860px] text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.03] tracking-[-0.045em] text-[#183A51]">
          Como fica o seu dia com a Lumia
        </h2>
        <p className="mt-4 max-w-[640px] text-[17px] leading-[1.6] text-[#183A51]/60">
          {texto}
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          {/* tela presa (computador) */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="overflow-hidden rounded-[28px] bg-[#0d1f2d] p-3 shadow-[0_40px_80px_-40px_rgba(13,31,45,0.7)]">
                <div className="flex items-center justify-between px-3 pb-3 pt-1">
                  <span className="text-[14px] font-semibold text-white">
                    <span className="text-[#7FE0BF]">{p.hora}</span> · {p.tag}
                  </span>
                  <span className="flex gap-1.5">
                    {PASSOS.map((_, i) => (
                      <span key={i} className={`h-1.5 rounded-full transition-all ${i === ativo ? "w-6 bg-[#7FE0BF]" : "w-1.5 bg-white/25"}`} />
                    ))}
                  </span>
                </div>
                <video
                  key={p.video}
                  className="block aspect-video w-full rounded-[18px] bg-[#071824] object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={`/videos/${p.video}-poster.jpg`}
                  aria-hidden="true"
                >
                  <source src={`/videos/${p.video}.webm`} type="video/webm" />
                  <source src={`/videos/${p.video}.mp4`} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>

          {/* linha do dia */}
          <ol className="relative">
            <span aria-hidden="true" className="absolute bottom-8 left-[39px] top-8 w-px bg-[#183A51]/12" />
            {PASSOS.map((s, i) => (
              <li
                key={s.hora}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-i={i}
                className="relative flex gap-5 py-5 lg:min-h-[46vh] lg:items-center"
              >
                <span
                  className={`relative z-10 flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-full text-[18px] font-semibold tracking-[-0.02em] ring-8 ring-white transition-colors duration-300 ${
                    i === ativo ? "bg-[#183A51] text-[#7FE0BF]" : "bg-[#F3F6F8] text-[#183A51]/50"
                  }`}
                >
                  {s.hora}
                </span>
                <div className="min-w-0 flex-1 pt-2 lg:pt-0">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4CB794]">{s.tag}</p>
                  <h3 className={`mt-1.5 text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] transition-colors sm:text-[26px] ${i === ativo ? "text-[#183A51]" : "text-[#183A51] lg:text-[#183A51]/45"}`}>
                    {s.titulo}
                  </h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-[#183A51]/65">{s.texto}</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/videos/${s.video}-poster.jpg`} alt="" loading="lazy" className="mt-4 aspect-video w-full rounded-[16px] object-cover ring-1 ring-[#183A51]/10 lg:hidden" />
                </div>
              </li>
            ))}
            <li className="relative flex items-center gap-5 py-5">
              <span className="relative z-10 flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-full bg-[#4CB794] text-[18px] font-semibold text-white ring-8 ring-white">
                22:00
              </span>
              <p className="text-[22px] font-semibold leading-[1.25] tracking-[-0.025em] text-[#183A51] sm:text-[26px]">
                Você não precisa abrir o WhatsApp para saber como está a clínica.
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
