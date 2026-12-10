"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

// Vídeo do depoimento no topo da LP. Quem chega do anúncio acabou de ver
// esse vídeo: com legenda gravada ele roda mudo sozinho (reconhecimento
// imediato do rosto); sem legenda fica parado na capa até a pessoa tocar.
export default function VideoDepoimento({
  src,
  poster,
  nome,
  legendado,
  formato = "story",
  local = "lp-hero",
}: {
  src: string;
  poster: string;
  nome: string;
  legendado: boolean;
  /** story: 9:16 até 340px; retrato: 4:5 na largura toda (LPs mobile) */
  formato?: "story" | "retrato";
  local?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mudo, setMudo] = useState(true);
  const [tocando, setTocando] = useState(false);
  const [progresso, setProgresso] = useState(0);

  // vídeo legendado: só toca enquanto está na tela
  useEffect(() => {
    const v = ref.current;
    if (!v || !legendado) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) void v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [legendado]);

  const ouvir = () => {
    const v = ref.current;
    if (!v) return;
    if (mudo || v.paused) {
      // primeiro toque: recomeça do início, com som
      if (mudo) v.currentTime = 0;
      v.muted = false;
      setMudo(false);
      void v.play();
      track("testimonial_play", { testimonial: nome, local });
    } else {
      v.pause();
    }
  };

  return (
    <div className={`relative mx-auto w-full overflow-hidden bg-[#0d1a28] ring-1 ring-white/10 ${formato === "retrato" ? "aspect-[4/5] rounded-[24px]" : "aspect-[9/16] max-w-[340px] rounded-[28px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={mudo}
        loop={mudo}
        playsInline
        preload={legendado ? "auto" : "none"}
        className="absolute inset-0 h-full w-full object-cover"
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgresso(v.currentTime / v.duration);
        }}
        onEnded={() => {
          setMudo(true);
          setProgresso(0);
        }}
      />

      <div className="absolute inset-x-4 top-4 h-[3px] overflow-hidden rounded-full bg-white/30">
        <div className="h-full bg-white" style={{ width: `${progresso * 100}%` }} />
      </div>

      <button
        type="button"
        onClick={ouvir}
        aria-label={!mudo && tocando ? `Pausar depoimento de ${nome}` : `Ouvir depoimento de ${nome} com som`}
        className="absolute inset-0"
      >
        {(mudo || !tocando) && (
          <span className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white/90 py-2 pl-2 pr-4 text-[13px] font-semibold text-[#183A51] shadow-lg backdrop-blur">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4CB794] text-white">
              {mudo ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 5 6 9H2v6h4l5 4z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              )}
            </span>
            {mudo ? "Ouvir com som" : "Continuar"}
          </span>
        )}
      </button>
    </div>
  );
}
