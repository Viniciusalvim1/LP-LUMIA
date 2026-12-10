"use client";

import { useEffect, useRef, useState } from "react";

// O sistema como um dia da clínica, em carrossel de deslizar. Cada cartão
// tem a demo quadrada (versão reenquadrada para o celular, ver
// videos/src/demo/Vertical.tsx) e só o cartão à vista toca, para não gastar
// dados de quem está no 4G.
const PASSOS = [
  { hora: "07:00", tag: "Agenda que confirma sozinha", titulo: "Os lembretes de amanhã já saíram", texto: "Cada paciente confirma no WhatsApp com um toque. A agenda se atualiza sozinha.", video: "agenda" },
  { hora: "09:40", tag: "Funil + agentes de IA", titulo: "O lead do anúncio não ficou esperando", texto: "A IA responde na hora, tira as dúvidas e deixa tudo anotado no funil para a equipe.", video: "funil" },
  { hora: "11:30", tag: "Pacotes e contratos", titulo: "Pacote vendido, sessões já na agenda", texto: "A venda gera de uma vez as sessões, o contrato e as parcelas.", video: "venda" },
  { hora: "11:32", tag: "Lumia Checkout", titulo: "Pagou pelo WhatsApp", texto: "Link com Pix, cartão ou boleto. A parcela entra como paga sozinha no financeiro.", video: "checkout" },
  { hora: "15:00", tag: "Prontuário e estoque", titulo: "Atendimento registrado", texto: "Ficha, observações e assinatura no histórico. O estoque baixa sozinho.", video: "atendimento" },
  { hora: "19:00", tag: "Financeiro", titulo: "O dia já fechou", texto: "DRE, margem e comissões atualizados com o que aconteceu no dia.", video: "financeiro" },
];

const base = (v: string) => `/videos/demos/q/${v}`;

export default function Sistema({ texto }: { texto: string }) {
  const trilho = useRef<HTMLDivElement>(null);
  const secao = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [ativo, setAtivo] = useState(0);
  const [visivel, setVisivel] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [ativoD, setAtivoD] = useState(0);
  const videoD = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const ver = () => setDesktop(mq.matches);
    ver();
    mq.addEventListener("change", ver);
    return () => mq.removeEventListener("change", ver);
  }, []);

  // qual cartão está à vista dentro do trilho
  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAtivo(Number((e.target as HTMLElement).dataset.i))),
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll("[data-i]").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // a seção está na tela?
  useEffect(() => {
    const el = secao.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (!desktop && visivel && i === ativo) {
        v.currentTime = 0;
        void v.play().catch(() => {});
      } else v.pause();
    });
  }, [ativo, visivel, desktop]);

  // computador: um vídeo grande (versão horizontal) que avança sozinho
  useEffect(() => {
    const v = videoD.current;
    if (!v) return;
    if (desktop && visivel) void v.play().catch(() => {});
    else v.pause();
  }, [desktop, visivel, ativoD]);

  const ir = (i: number) => {
    const el = trilho.current;
    const card = el?.querySelector<HTMLElement>(`[data-i="${i}"]`);
    if (el && card) el.scrollTo({ left: card.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <section id="sistema" ref={secao} className="scroll-mt-4 bg-[#071621] py-12 text-white lg:py-24">
      <div className="mx-auto max-w-[1180px] px-4 lg:px-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7FE0BF] lg:text-[13px]">O sistema por trás da virada</p>
        <h2 className="mt-2 text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] lg:text-[48px] lg:tracking-[-0.045em]">Um dia da sua clínica com a Lumia</h2>
        <p className="mt-2 text-[14.5px] leading-[1.55] text-white/65 lg:mt-4 lg:max-w-[640px] lg:text-[17px]">{texto}</p>
      </div>

      <div
        ref={trilho}
        className="mt-6 flex snap-x snap-mandatory gap-3 lg:hidden overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PASSOS.map((p, i) => (
          <article key={p.video} data-i={i} className="w-[86%] shrink-0 snap-start">
            <div className="overflow-hidden rounded-[22px] bg-[#071824] ring-1 ring-white/10">
              <video
                ref={(el) => {
                  videos.current[i] = el;
                }}
                className="block aspect-square w-full object-cover"
                muted
                loop
                playsInline
                preload={i === 0 ? "metadata" : "none"}
                poster={`${base(p.video)}-poster.jpg`}
                aria-label={p.titulo}
              >
                <source src={`${base(p.video)}.webm`} type="video/webm" />
                <source src={`${base(p.video)}.mp4`} type="video/mp4" />
              </video>
            </div>
            <p className="mt-4 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7FE0BF]">
              <span className="rounded-full bg-[#7FE0BF]/15 px-2 py-0.5 tabular-nums">{p.hora}</span>
              {p.tag}
            </p>
            <h3 className="mt-2 text-[19px] font-semibold leading-[1.25] tracking-[-0.02em]">{p.titulo}</h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.5] text-white/65">{p.texto}</p>
          </article>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between px-4 lg:hidden">
        <div className="flex gap-1.5">
          {PASSOS.map((p, i) => (
            <button
              key={p.video}
              type="button"
              onClick={() => ir(i)}
              aria-label={`Ver ${p.hora}: ${p.titulo}`}
              className={`h-2 rounded-full transition-all ${i === ativo ? "w-6 bg-[#7FE0BF]" : "w-2 bg-white/25"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => ir((ativo + 1) % PASSOS.length)}
          className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-[13px] font-semibold ring-1 ring-white/15"
        >
          {ativo === PASSOS.length - 1 ? "Voltar ao início" : "Próximo"}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
      {/* computador: vídeo horizontal grande + os horários clicáveis */}
      <div className="mx-auto mt-12 hidden max-w-[1180px] grid-cols-[1.55fr_1fr] gap-10 px-8 lg:grid">
        <div className="overflow-hidden rounded-[24px] bg-[#071824] ring-1 ring-white/10 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
          <video
            ref={videoD}
            key={PASSOS[ativoD].video}
            className="block aspect-video w-full object-cover"
            muted
            playsInline
            preload="none"
            poster={`/videos/demos/${PASSOS[ativoD].video}-poster.jpg`}
            onEnded={() => setAtivoD((i) => (i + 1) % PASSOS.length)}
            aria-label={PASSOS[ativoD].titulo}
          >
            <source src={`/videos/demos/${PASSOS[ativoD].video}.webm`} type="video/webm" />
            <source src={`/videos/demos/${PASSOS[ativoD].video}.mp4`} type="video/mp4" />
          </video>
        </div>
        <ol className="flex flex-col gap-1">
          {PASSOS.map((p, i) => {
            const on = i === ativoD;
            return (
              <li key={p.video}>
                <button
                  type="button"
                  onClick={() => setAtivoD(i)}
                  aria-pressed={on}
                  className={`flex w-full items-start gap-4 rounded-2xl px-4 py-3 text-left transition-colors ${on ? "bg-white/[0.08] ring-1 ring-white/15" : "hover:bg-white/[0.04]"}`}
                >
                  <span className={`mt-0.5 rounded-full px-2 py-0.5 text-[12px] font-semibold tabular-nums ${on ? "bg-[#7FE0BF] text-[#0d1f2d]" : "bg-white/10 text-white/60"}`}>{p.hora}</span>
                  <span>
                    <span className={`block text-[16px] font-semibold leading-[1.3] ${on ? "text-white" : "text-white/60"}`}>{p.titulo}</span>
                    {on && <span className="mt-1 block text-[14px] leading-[1.5] text-white/65">{p.texto}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
