"use client";

import { useEffect, useRef } from "react";
import SectionHead from "@/components/nova/SectionHead";

// LP de anúncio, seção 6 (StoryBrand: sucesso). No lugar do "antes e depois",
// o mesmo dia da seção 2, agora com a Lumia, em quatro horários. Cada um mostra
// a tela real (vídeos de /videos), que só toca quando aparece na tela.
const MOMENTOS = [
  {
    hora: "08:00",
    titulo: "A agenda já está confirmada",
    texto: "Os lembretes saíram pelo WhatsApp ontem. Quem não pode vir avisa antes, e o horário volta a ficar livre para encaixe.",
    video: "treinos/agenda",
  },
  {
    hora: "11:30",
    titulo: "Vendeu o pacote, as sessões já existem",
    texto: "A venda cria as sessões, o contrato e as parcelas de uma vez. Ninguém precisa lembrar quantas a paciente já fez.",
    video: "treinos/venda",
  },
  {
    hora: "15:10",
    titulo: "O lead do anúncio não esfria",
    texto: "A mensagem do Instagram ou do WhatsApp vira um card no funil, com a origem e quem é o responsável por responder.",
    video: "treinos/funil",
  },
  {
    hora: "19:00",
    titulo: "O dia fecha com o caixa batido",
    texto: "Receitas, despesas e comissões entram sozinhas a partir das vendas e dos atendimentos. O lucro do mês está num clique.",
    video: "financeiro",
  },
];

function VideoNaTela({ chave }: { chave: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      muted
      loop
      playsInline
      preload="none"
      poster={`/videos/${chave}-poster.jpg`}
    >
      <source src={`/videos/${chave}.webm`} type="video/webm" />
      <source src={`/videos/${chave}.mp4`} type="video/mp4" />
    </video>
  );
}

export default function UmDia() {
  return (
    <section id="com-a-lumia" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <SectionHead title={<>O mesmo dia, com a Lumia</>}>
          As mensagens continuam chegando. A diferença é que cada uma já cai no lugar certo, sem depender da sua memória.
        </SectionHead>

        <ol className="grid gap-3 lg:grid-cols-2">
          {MOMENTOS.map((m) => (
            <li key={m.hora} className="flex flex-col gap-5 rounded-[28px] bg-[#F3F6F8] p-4 sm:p-6">
              <div className="flex items-start gap-4 px-1 pt-1">
                <span className="shrink-0 rounded-full bg-[#183A51] px-3 py-1.5 text-[14px] font-semibold tabular-nums text-white">{m.hora}</span>
                <div>
                  <h3 className="text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#183A51] sm:text-[24px]">{m.titulo}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#183A51]/65 sm:text-[16px]">{m.texto}</p>
                </div>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#0d1a28]">
                <VideoNaTela chave={m.video} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
