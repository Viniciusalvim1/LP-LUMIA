"use client";

import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "@/components/nova/links";

// Botão fixo de WhatsApp no rodapé do celular. Só aparece depois que o hero
// sai da tela, para não repetir o botão que já está à vista.
export default function CtaFixo({ href = WHATSAPP_URL, local = "lp-fixo" }: { href?: string; local?: string } = {}) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    // some também enquanto a seção #falar (que já tem o botão) está na tela
    const onScroll = () => {
      const r = document.getElementById("falar")?.getBoundingClientRect();
      const falarNaTela = !!r && r.top < window.innerHeight && r.bottom > 0;
      setVisivel(window.scrollY > window.innerHeight * 0.8 && !falarNaTela);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-3 transition-transform duration-300 sm:hidden ${visivel ? "translate-y-0" : "translate-y-full"}`}
      style={{ fontFamily: "var(--font-display)", paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-local={local}
        tabIndex={visivel ? 0 : -1}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#183A51] px-6 py-4 text-[16px] font-semibold text-white shadow-[0_12px_32px_-8px_rgba(13,31,45,0.5)]"
      >
        Falar no WhatsApp
      </a>
    </div>
  );
}
