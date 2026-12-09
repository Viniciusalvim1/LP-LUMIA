"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SIGNUP_URL, WHATSAPP_URL } from "./links";

// Primeira linha gira; a segunda fica fixa. Cada frase é um resultado
// concreto que a Lumia entrega (todos sustentados pelo produto).
const PHRASES = [
  "Menos faltas",
  "Mais pacotes vendidos",
  "Agenda sempre cheia",
  "Sessões que voltam",
  "Contrato sem papel",
  "Financeiro em dia",
];

const TYPE_MS = 55;
const ERASE_MS = 28;
const HOLD_MS = 2200;
const GAP_MS = 250;

function useTypewriter(phrases: string[]) {
  const [idx, setIdx] = useState(0);
  const [len, setLen] = useState(phrases[0].length); // 1ª frase já aparece inteira (sem layout vazio no 1º paint)
  const [phase, setPhase] = useState<"typing" | "holding" | "erasing">("holding");

  useEffect(() => {
    const full = phrases[idx];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      t = len < full.length ? setTimeout(() => setLen(len + 1), TYPE_MS) : setTimeout(() => setPhase("holding"), 0);
    } else if (phase === "holding") {
      t = setTimeout(() => setPhase("erasing"), HOLD_MS);
    } else {
      t = len > 0
        ? setTimeout(() => setLen(len - 1), ERASE_MS)
        : setTimeout(() => {
            setIdx((idx + 1) % phrases.length);
            setPhase("typing");
          }, GAP_MS);
    }
    return () => clearTimeout(t);
  }, [idx, len, phase, phrases]);

  return phrases[idx].slice(0, len);
}

// anuncio: versão da LP de tráfego do Meta (/lp). Título fixo com a promessa,
// WhatsApp como botão principal e teste grátis como segundo.
export default function NovaHero({ anuncio = false }: { anuncio?: boolean }) {
  const text = useTypewriter(PHRASES);
  const local = anuncio ? "lp-hero" : "nova-hero";

  const botaoClaro =
    "group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[16px] font-semibold text-[#183A51] transition-transform hover:-translate-y-0.5 sm:w-auto";
  const botaoVidro =
    "inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/10 px-8 py-4 text-[16px] font-semibold text-white ring-1 ring-white/20 backdrop-blur-md transition-colors hover:bg-white/20 sm:w-auto";
  const seta = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );

  return (
    <section id="inicio" className="px-3 pt-3 sm:px-4">
      <div className="relative mx-auto flex min-h-[calc(100svh-24px)] max-w-[1600px] flex-col items-center justify-center overflow-hidden rounded-[28px] bg-[#0d1f2d] px-5 pb-28 pt-28 sm:pt-32 text-center sm:rounded-[36px] sm:pb-32">
        <CenaFundo />

        <div className="relative z-10 flex flex-col items-center" style={{ fontFamily: "var(--font-display)" }}>
          <p className="mb-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-4 py-2 text-[12px] font-medium text-white/85 ring-1 ring-white/15 backdrop-blur-md sm:text-[14px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4CB794]" />
            {anuncio ? "Para donas de clínica de estética" : "Sistema de gestão para clínicas de estética"}
          </p>

          {anuncio ? (
            <h1 className="font-semibold leading-[1.02] tracking-[-0.045em] text-white [text-shadow:0_4px_40px_rgba(13,31,45,0.5)]">
              <span className="block text-[clamp(38px,6.6vw,96px)] text-[#7FE0BF]">Clínica cheia,</span>
              <span className="block text-[clamp(38px,6.6vw,96px)]">sem viver no WhatsApp</span>
            </h1>
          ) : (
            <h1 className="font-semibold leading-[1.02] tracking-[-0.045em] text-white [text-shadow:0_4px_40px_rgba(13,31,45,0.5)]">
              <span className="sr-only">
                Lumia, sistema de gestão para clínicas de estética: menos faltas, mais pacotes vendidos e financeiro em dia.
              </span>
              {/* no celular a frase pode quebrar: reserva 2 linhas para o bloco não pular */}
              <span
                aria-hidden="true"
                className="flex min-h-[2.04em] items-end justify-center text-[clamp(38px,6.6vw,96px)] sm:block sm:min-h-0"
              >
                <span className="text-[#7FE0BF] sm:whitespace-nowrap">
                  {text}
                  <span className="ml-[0.04em] inline-block h-[0.82em] w-[0.06em] translate-y-[0.08em] animate-pulse rounded-full bg-[#7FE0BF] align-baseline" />
                </span>
              </span>
              <span aria-hidden="true" className="block text-[clamp(38px,6.6vw,96px)]">
                na sua clínica
              </span>
            </h1>
          )}

          <p className="mt-7 max-w-[620px] text-[16px] leading-[1.6] text-white/85 [text-shadow:0_2px_20px_rgba(13,31,45,0.6)] sm:text-[19px]">
            {anuncio
              ? "A agenda confirma as pacientes sozinha, o pacote vendido já vira sessões e o caixa fecha no fim do dia. Você volta a cuidar das pacientes, não da bagunça."
              : "Agenda com confirmação automática no WhatsApp, venda de pacotes que já vira sessões e contrato, financeiro com DRE. A operação inteira num sistema só, feito para estética."}
          </p>

          <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            {anuncio ? (
              <>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-local={local} className={botaoClaro}>
                  Falar no WhatsApp
                  {seta}
                </a>
                <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" data-local={local} className={botaoVidro}>
                  Testar grátis por 14 dias
                </a>
              </>
            ) : (
              <>
                <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" data-local={local} className={botaoClaro}>
                  Testar grátis
                  {seta}
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-local={local} className={botaoVidro}>
                  Falar com um especialista
                </a>
              </>
            )}
          </div>

          <ul className="mt-6 flex flex-col items-center gap-2 text-[13px] text-white/75 sm:flex-row sm:gap-6 sm:text-[14px]">
            <li className="flex items-center gap-2">
              <Check /> A partir de R$ 149,90/mês
            </li>
            <li className="flex items-center gap-2">
              <Check /> 14 dias grátis, sem fidelidade
            </li>
            <li className="flex items-center gap-2">
              <Check /> +100 clínicas ativas
            </li>
          </ul>
        </div>

        {/* aba branca encaixada na base do bloco */}
        <div
          className="absolute bottom-0 left-1/2 z-10 flex w-max -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-t-[22px] bg-white px-4 pb-3 pt-3.5 sm:pb-3.5 text-[12.5px] text-[#183A51]/70 sm:gap-8 sm:px-8 sm:text-[14px]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="flex items-center gap-2">
            <Image src="/images/selos/meta.png" alt="Meta" width={560} height={118} className="h-[15px] w-auto sm:h-[18px]" />
            <span>Business Partner</span>
          </span>
          <span className="h-5 w-px bg-[#183A51]/15" />
          <span className="flex items-center gap-2">
            <span className="hidden sm:inline">Pagamentos com</span>
            <Image src="/images/selos/netcred.png" alt="Netcred, meios de pagamento" width={454} height={128} className="h-[28px] w-auto sm:h-[36px]" />
          </span>
        </div>
      </div>
    </section>
  );
}

// Fundo do hero: a cama na montanha com a cidade acesa lá embaixo (calma x
// correria) e, no céu à direita, a lua crescente com a estrela verde-água na
// posição do ponto do logo.
// Vídeo em loop de 6,5 s (gerado no Gemini, trecho de 2 a 10 s, sem áudio, ampliado
// para 1080p): grama ao vento, neblina no vale, cidade e estrelas cintilando. A lua
// e a estrela ficam congeladas (no original a lua anda e "pulava" a cada volta) e o
// pulso da estrela é desenhado por cima. Ao trocar o vídeo, mude o nome do arquivo
// (v3, v4...) para o navegador não reaproveitar o antigo do cache.
// A foto (1º quadro do vídeo) fica por baixo: aparece enquanto o vídeo carrega
// e é o que fica para quem prefere menos movimento.
// O vídeo só fica visível depois de realmente tocar: quando o iPhone bloqueia o
// autoplay (Modo Pouca Energia, navegador do Instagram), ele desenha um botão de
// play sobre o vídeo. Invisível, sobra só a foto.
function CenaFundo() {
  const [tocando, setTocando] = useState(false);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* ampliado a partir do topo: a cama desce para a base e sobra céu para o texto */}
      {/* celular: vídeo vertical próprio (hero-mobile); do sm em diante, o horizontal.
          O <source media> faz o navegador baixar só o vídeo da tela em que abriu. */}
      <div className="absolute inset-0 sm:origin-top sm:scale-[1.12]">
        <picture>
          <source media="(min-width: 640px)" srcSet="/videos/hero-noite-v3-poster.jpg" />
          <img
            src="/videos/hero-mobile-v1-poster.jpg"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[65%_100%] sm:object-[50%_70%]"
          />
        </picture>
        <video
          className={`absolute inset-0 h-full w-full object-cover object-[65%_100%] motion-reduce:hidden sm:object-[50%_70%] ${tocando ? "opacity-100" : "opacity-0"}`}
          // timeupdate se repete enquanto toca: pega mesmo se o vídeo começar antes de o React hidratar
          onTimeUpdate={(e) => {
            if (!e.currentTarget.paused) setTocando(true);
          }}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source media="(min-width: 640px)" src="/videos/hero-noite-v3.webm" type="video/webm" />
          <source media="(min-width: 640px)" src="/videos/hero-noite-v3.mp4" type="video/mp4" />
          <source src="/videos/hero-mobile-v1.webm" type="video/webm" />
          <source src="/videos/hero-mobile-v1.mp4" type="video/mp4" />
        </video>
      </div>
      {/* véus para o texto ler bem: topo (navbar), centro (título), parágrafo (sobre as luzes da cidade) e base (aba) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_48%_at_50%_42%,rgba(13,31,45,0.55),transparent_75%),radial-gradient(ellipse_42%_26%_at_50%_64%,rgba(13,31,45,0.6),transparent_80%),linear-gradient(180deg,rgba(13,31,45,0.55),transparent_24%),linear-gradient(0deg,rgba(13,31,45,0.65),transparent_32%)]" />
      {/* no celular o texto desce até a grama: véu extra na metade de baixo */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(13,31,45,0.7),transparent_55%)] sm:hidden" />
    </div>
  );
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4CB794" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}
