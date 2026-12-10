"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import SectionHead from "./SectionHead";

// Seção 6: depoimentos em formato de stories (9:16), toque para ouvir.
const BLOB = "https://p5baoahwu1dipoiy.public.blob.vercel-storage.com";

export type StoryDepoimento = { nome: string; papel: string; frase: string; src: string; poster: string };

const STORIES: StoryDepoimento[] = [
  {
    nome: "Dra. Franciene",
    papel: "Clínica Essence",
    frase: "Já estive com outros 6 sistemas e nenhum chegou aos pés da Lumia",
    src: `${BLOB}/depoimentos/Depoimento%20Lumia.mp4`,
    poster: "/images/nova/capa-franciene.jpg",
  },
  {
    nome: "Dra. Carina",
    papel: "Clínica de estética",
    frase: "O sistema é muito fácil e intuitivo, facilitando muito meu dia a dia",
    // o arquivo antigo no Blob saiu do ar (404): versão comprimida servida pelo próprio site
    src: "/videos/depoimento-carina.mp4",
    poster: "/images/nova/capa-carina.jpg",
  },
  {
    nome: "Rafael",
    papel: "Clinescultural Savassi",
    frase: "Eu recomendo o sistema Lumia para quem deseja melhorar seus resultados",
    src: `${BLOB}/depoimentos/0717%281%29.mp4`,
    poster: "/images/nova/capa-rafael.jpg",
  },
];

export default function Depoimentos({
  stories = STORIES,
  titulo = <>Quem troca não volta pra planilha</>,
  texto = "Donas de clínica contando, com as próprias palavras, como ficou a rotina depois da Lumia. Toque para ouvir.",
}: {
  stories?: StoryDepoimento[];
  titulo?: React.ReactNode;
  texto?: React.ReactNode;
} = {}) {
  const [tocando, setTocando] = useState<number | null>(null);

  return (
    <section id="depoimentos" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <SectionHead title={titulo}>{texto}</SectionHead>

        <ul className="-mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:mx-auto lg:grid lg:max-w-[1080px] lg:grid-cols-3 lg:overflow-visible">
          {stories.map((s, i) => (
            <li key={s.nome} className="w-[78%] shrink-0 snap-center sm:w-[46%] lg:w-auto">
              <Story s={s} ativo={tocando === i} onPlay={() => setTocando(i)} onStop={() => setTocando((t) => (t === i ? null : t))} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Story({
  s,
  ativo,
  onPlay,
  onStop,
}: {
  s: StoryDepoimento;
  ativo: boolean;
  onPlay: () => void;
  onStop: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [progresso, setProgresso] = useState(0);

  // só um story toca por vez: se outro começou, este pausa
  useEffect(() => {
    if (!ativo) ref.current?.pause();
  }, [ativo]);

  const alternar = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      onPlay();
      void v.play();
      track("testimonial_play", { testimonial: s.nome });
    } else {
      v.pause();
      onStop();
    }
  };

  return (
    <div className="group relative aspect-[9/16] overflow-hidden rounded-[28px] bg-[#0d1a28]">
      <video
        ref={ref}
        src={s.src}
        poster={s.poster}
        playsInline
        preload="none"
        className="absolute inset-0 h-full w-full object-cover"
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgresso(v.currentTime / v.duration);
        }}
        onEnded={() => {
          setProgresso(0);
          onStop();
        }}
      />

      {/* barra de progresso estilo stories */}
      <div className="absolute inset-x-4 top-4 h-[3px] overflow-hidden rounded-full bg-white/30">
        <div className="h-full bg-white" style={{ width: `${progresso * 100}%` }} />
      </div>

      {/* frase + nome por cima da capa; somem enquanto o vídeo toca */}
      <div
        className={`pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0d1f2d]/95 via-[#0d1f2d]/35 via-45% to-transparent p-5 text-white transition-opacity duration-300 sm:p-7 ${
          ativo ? "opacity-0" : "opacity-100"
        }`}
      >
        <span aria-hidden="true" className="text-[56px] leading-[0.6] text-[#4CB794]">“</span>
        <p className="mt-3 text-[clamp(20px,1.7vw,26px)] font-semibold leading-[1.22] tracking-[-0.02em]">{s.frase}</p>
        <p className="mt-4 flex items-center gap-2 text-[14px]">
          <span className="font-semibold text-[#7fe0bd]">{s.nome}</span>
          <span className="text-white/60">· {s.papel}</span>
        </p>
      </div>

      <button
        type="button"
        onClick={alternar}
        aria-label={ativo ? `Pausar depoimento de ${s.nome}` : `Ouvir depoimento de ${s.nome}`}
        className="absolute inset-0"
      >
        {!ativo && (
          <span className="absolute right-5 top-9 flex items-center gap-2 rounded-full bg-white/90 py-2 pl-2 pr-4 text-[13px] font-semibold text-[#183A51] shadow-lg backdrop-blur transition group-hover:scale-105">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4CB794] text-white">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </span>
            Ouvir
          </span>
        )}
      </button>
    </div>
  );
}
