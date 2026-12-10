"use client";

import { useEffect, useState } from "react";
import { IconeWhats } from "@/components/lpv/HeroDepoimento";
import { OFERTA } from "@/components/lpv2/historias";

// Barra do WhatsApp presa no rodapé do celular. Já aparece na primeira tela
// (o botão do topo fica abaixo do vídeo) e some enquanto o botão do topo ou o
// fechamento (#falar) estão à vista, para não repetir botão.
export default function BarraFixa({ href, local }: { href: string; local: string }) {
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    const alvos = ["hero-cta", "falar"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const naTela = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? naTela.add(e.target) : naTela.delete(e.target)));
      setVisivel(naTela.size === 0);
    });
    alvos.forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[480px] px-3 lg:hidden pt-2 transition-transform duration-300 ${visivel ? "translate-y-0" : "translate-y-[120%]"}`}
      style={{ paddingBottom: "max(10px, env(safe-area-inset-bottom))", fontFamily: "var(--font-display)" }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-local={local}
        tabIndex={visivel ? 0 : -1}
        className="flex w-full flex-col items-center justify-center rounded-[20px] bg-[#4CB794] px-5 py-2.5 text-white shadow-[0_12px_32px_-8px_rgba(13,31,45,0.55)] active:scale-[0.98]"
      >
        <span className="flex items-center gap-2 text-[16px] font-semibold">
          <IconeWhats />
          Falar no WhatsApp
        </span>
        <span className="text-[11.5px] text-white/85">{OFERTA.resumo}</span>
      </a>
    </div>
  );
}
