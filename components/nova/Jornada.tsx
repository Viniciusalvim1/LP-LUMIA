"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";

// "Do anúncio ao Pix": a jornada de uma paciente (Juliana) contada em cards
// animados e sincronizados. Cada card abre com o RESULTADO para a clínica
// (título grande) e mostra a tela que entrega esse resultado. Um único relógio
// (passo) move todos juntos: anúncio vira lead, a IA atende e passa para a
// equipe, a agenda confirma, o Pix cai com baixa automática, a sessão fica
// registrada e a paciente volta. Os dados são ilustrativos.

const display = { fontFamily: "var(--font-display)" } as const;

const PASSO_MS = 1500;
const ULTIMO = 13; // estado final, segurado alguns passos antes de recomeçar
const TOTAL = 20;

function useRoteiro() {
  const ref = useRef<HTMLDivElement>(null);
  const visivel = useInView(ref, { amount: 0.2 });
  const [passo, setPasso] = useState(0);
  const [reduzido, setReduzido] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduzido(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!visivel || reduzido) return;
    const t = setInterval(() => setPasso((p) => (p + 1) % TOTAL), PASSO_MS);
    return () => clearInterval(t);
  }, [visivel, reduzido]);

  return { ref, passo: reduzido ? ULTIMO : Math.min(passo, ULTIMO) };
}

export default function Jornada() {
  const { ref, passo } = useRoteiro();

  return (
    <section id="jornada" className="scroll-mt-24 px-3 py-24 sm:px-4 sm:py-32" style={display}>
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-10 grid gap-5 px-2 sm:px-6 lg:mb-12 lg:grid-cols-[1fr_420px] lg:items-end">
          <h2 className="text-[clamp(36px,5.4vw,76px)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#183A51]">
            Do anúncio ao Pix,
            <br className="hidden sm:block" /> sem sair da Lumia
          </h2>
          <p className="text-[17px] leading-[1.6] text-[#183A51]/65">
            Siga a Juliana: ela vê seu anúncio, conversa com a IA, marca, paga e volta. Cada etapa acontece sozinha,
            num sistema só.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[460px_460px]">
          <CardAgenteIA passo={passo} />
          <CardFunil passo={passo} />
          <CardAgenda passo={passo} />
          <CardCheckout passo={passo} />
          <CardSessao passo={passo} />
          <CardVolta passo={passo} />
        </div>
      </div>
    </section>
  );
}

/* ── peças comuns ───────────────────────────────────────────── */
function Etapa({ n, children, tom = "claro" }: { n: number; children: React.ReactNode; tom?: "claro" | "vidro" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-semibold ${
        tom === "vidro" ? "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur" : "bg-white text-[#183A51]"
      }`}
    >
      <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${tom === "vidro" ? "bg-white text-[#183A51]" : "bg-[#183A51] text-white"}`}>
        {n}
      </span>
      {children}
    </span>
  );
}

function Titulo({ children, claro }: { children: React.ReactNode; claro?: boolean }) {
  return (
    <h3 className={`mt-4 text-[26px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[30px] ${claro ? "text-white" : "text-[#183A51]"}`}>
      {children}
    </h3>
  );
}

function Sub({ children, claro }: { children: React.ReactNode; claro?: boolean }) {
  return <p className={`mt-2 max-w-[440px] text-[15px] leading-[1.5] ${claro ? "text-white/80" : "text-[#183A51]/65"}`}>{children}</p>;
}

function Aparece({ show, children, className = "" }: { show: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Check({ className = "", size = 12 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={className} aria-hidden="true">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

function Digitando() {
  return (
    <span className="flex items-center gap-1 px-1 py-1">
      {[0, 150, 300].map((d) => (
        <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#1D1D1D]/35" style={{ animationDelay: `${d}ms` }} />
      ))}
    </span>
  );
}

/* ── 1. Agente de IA atende (foto + WhatsApp) ───────────────── */
const CHAT = [
  { de: "p", t: "Oi! Vi o anúncio do laser. Quanto fica a axila?", em: 0 },
  { de: "ia", t: "Oi, Juliana! O pacote de 10 sessões sai em 12x de R$ 89. Quer marcar uma avaliação?", em: 2 },
  { de: "p", t: "Quero! Pode ser sexta à tarde?", em: 3 },
  { de: "ia", t: "Perfeito! Já passei para a Camila, ela confirma seu horário agora 💚", em: 5 },
] as const;

function CardAgenteIA({ passo }: { passo: number }) {
  const digitando = passo === 1 || passo === 4;
  return (
    <article className="relative min-h-[620px] overflow-hidden rounded-[28px] bg-[#C9754F] md:col-span-2 lg:col-span-5 lg:min-h-0">
      <Image src="/images/nova/paciente-celular.jpg" alt="Paciente conversando com a clínica pelo WhatsApp" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[18%_40%]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/0 via-40% to-black/30" />
      <div className="absolute left-5 right-5 top-5 sm:left-7 sm:top-7">
        <Etapa n={1} tom="vidro">Agente de IA no WhatsApp e Instagram</Etapa>
        <Titulo claro>
          Responde em segundos,
          <br /> até de madrugada
        </Titulo>
      </div>

      {/* WhatsApp */}
      <div className="absolute inset-x-4 bottom-4 overflow-hidden rounded-[22px] bg-[#EFEAE2] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:left-auto sm:right-4 sm:w-[300px]">
        <div className="flex items-center gap-3 bg-white px-4 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4CB794] text-[14px] font-semibold text-white">B</span>
          <span className="flex-1 leading-tight">
            <span className="block text-[15px] font-semibold text-[#1D1D1D]">Bella Estética</span>
            <span className={`block text-[12px] ${digitando ? "text-[#25A060]" : "text-[#1D1D1D]/45"}`}>{digitando ? "digitando…" : "online"}</span>
          </span>
          <span className="rounded-full bg-[#4CB794]/15 px-2 py-1 text-[10px] font-semibold text-[#2f8f6f]">IA ativa</span>
        </div>
        <div className="flex h-[236px] flex-col justify-end gap-1.5 overflow-hidden px-2.5 py-2.5">
          {CHAT.filter((m) => passo >= m.em).map((m, i) => (
            <div key={i} className={`animate-[nova-msg_0.35s_ease-out] ${m.de === "p" ? "self-end" : "self-start"}`}>
              <p
                className={`max-w-[240px] rounded-[12px] px-3 py-1.5 text-[12.5px] leading-[1.38] text-[#1D1D1D] shadow-[0_1px_1px_rgba(0,0,0,0.06)] ${
                  m.de === "p" ? "rounded-tr-[3px] bg-[#D9FDD3]" : "rounded-tl-[3px] bg-white"
                }`}
              >
                {m.t}
              </p>
            </div>
          ))}
          {digitando && (
            <div className="self-start rounded-[12px] rounded-tl-[3px] bg-white px-3 py-2 shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
              <Digitando />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* ── 2. O lead entra no funil sozinho ───────────────────────── */
const COLUNAS = ["Novo lead", "Qualificado", "Agendamento"];

function CardFunil({ passo }: { passo: number }) {
  const col = passo >= 5 ? 2 : passo >= 2 ? 1 : 0;
  return (
    <article className="flex flex-col rounded-[28px] bg-[#F3F6F8] p-5 sm:p-7 lg:col-span-3">
      <Etapa n={2}>Funil de vendas</Etapa>
      <Titulo>Nenhum lead se perde</Titulo>
      <Sub>Quem clica no anúncio já cai no funil, com origem e etapa.</Sub>

      <div className="mt-auto pt-5">
        {/* anúncio de origem */}
        <div className="mb-2 flex items-center gap-2.5 rounded-[14px] bg-white p-2.5 shadow-[0_1px_2px_rgba(24,58,81,0.06)]">
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[10px]">
            <Image src="/images/nova/procedimento.jpg" alt="" fill sizes="40px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[12px] font-semibold text-[#183A51]">Depilação a laser · 1ª sessão grátis</span>
            <span className="block text-[11px] text-[#1877F2]">Anúncio patrocinado · Instagram</span>
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {COLUNAS.map((c, i) => (
            <div key={c} className="flex min-h-[132px] flex-col gap-1.5 rounded-[14px] bg-white/70 p-1.5">
              <p className="px-1 pt-1 text-[9.5px] font-semibold uppercase tracking-[0.04em] text-[#183A51]/45">{c}</p>
              {i === 0 && col !== 0 && <Fantasma nome="Bruna T." />}
              {i === 1 && <Fantasma nome="Lívia M." />}
              {col === i && (
                <div key={`j-${i}`} className="animate-[nova-msg_0.35s_ease-out] rounded-[10px] bg-white p-2 shadow-[0_4px_14px_rgba(24,58,81,0.12)] ring-1 ring-[#4CB794]/50">
                  <p className="text-[12px] font-semibold text-[#183A51]">Juliana R.</p>
                  <p className="mt-0.5 text-[10px] text-[#183A51]/55">Laser · Axila</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function Fantasma({ nome }: { nome: string }) {
  return (
    <div className="rounded-[10px] bg-white/80 p-2">
      <p className="text-[12px] font-medium text-[#183A51]/45">{nome}</p>
      <p className="mt-0.5 h-1.5 w-10 rounded-full bg-[#183A51]/10" />
    </div>
  );
}

/* ── 3. Agenda inteligente ──────────────────────────────────── */
function CardAgenda({ passo }: { passo: number }) {
  const marcada = passo >= 6;
  const confirmada = passo >= 7;
  return (
    <article className="flex flex-col rounded-[28px] bg-[#F3F6F8] p-5 sm:p-7 lg:col-span-4">
      <Etapa n={3}>Agenda inteligente</Etapa>
      <Titulo>Agenda cheia e confirmada</Titulo>
      <Sub>Encaixa no horário livre da profissional certa e confirma pelo WhatsApp.</Sub>
      <div className="mt-auto space-y-1.5 pt-5">
        <Slot h="13:30" nome="Marianna S." proc="Limpeza de pele" />
        <div
          className={`relative flex items-center gap-3 rounded-[14px] px-3 py-3 transition-all duration-500 ${
            marcada ? "bg-white shadow-[0_10px_30px_rgba(24,58,81,0.14)] ring-2 ring-[#4CB794]" : "border border-dashed border-[#183A51]/25"
          }`}
        >
          <span className="w-11 text-[13px] font-semibold tabular-nums text-[#183A51]">14:30</span>
          {marcada ? (
            <>
              <span className="flex-1 animate-[nova-msg_0.35s_ease-out]">
                <span className="block text-[15px] font-semibold text-[#183A51]">Juliana R.</span>
                <span className="block text-[11px] text-[#183A51]/55">Avaliação · Laser · Camila</span>
              </span>
              <span
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  confirmada ? "bg-[#4CB794] text-white" : "bg-[#1673A3]/10 text-[#1673A3]"
                }`}
              >
                {confirmada && <Check />}
                {confirmada ? "Confirmado" : "Agendado"}
              </span>
            </>
          ) : (
            <span className="flex-1 text-[13px] text-[#183A51]/45">Horário livre · Camila</span>
          )}
        </div>
        <Slot h="16:00" nome="Danielle L." proc="Enzimas · Sessão 4/8" />
        <Aparece show={confirmada} className="pt-1">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#2f8f6f]">
            <Check /> Lembrete enviado · Juliana confirmou com 1 toque
          </p>
        </Aparece>
      </div>
    </article>
  );
}

function Slot({ h, nome, proc }: { h: string; nome: string; proc: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[14px] bg-white/70 px-3 py-2.5">
      <span className="w-11 text-[13px] font-semibold tabular-nums text-[#183A51]/50">{h}</span>
      <span className="flex-1">
        <span className="block text-[14px] font-medium text-[#183A51]/70">{nome}</span>
        <span className="block text-[11px] text-[#183A51]/45">{proc}</span>
      </span>
      <span className="flex items-center gap-1 text-[11px] font-semibold text-[#2f8f6f]/80">
        <Check size={10} /> Confirmado
      </span>
    </div>
  );
}

/* ── 4. Lumia Checkout ──────────────────────────────────────── */
// QR ilustrativo, sempre igual (não é um código de verdade)
const QR = "1111111001011111111111000001010011101000001101110101101000101110110111010011010111011011101011101010111011000001001010100000111111110101011111111";

function CardCheckout({ passo }: { passo: number }) {
  const abrindo = passo >= 8;
  const pago = passo >= 9;
  const baixa = passo >= 10;
  return (
    <article className="relative flex min-h-[640px] flex-col overflow-hidden rounded-[28px] bg-[#B8664A] md:col-span-2 lg:col-span-5 lg:min-h-0">
      <Image src="/images/nova/pagamento.jpg" alt="Paciente pagando o pacote pelo celular" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[25%_35%]" />
      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/25 via-50% to-black/0" />

      {/* aviso que chega quando o Pix cai */}
      <div
        className={`absolute left-1/2 top-4 z-20 w-[min(92%,380px)] -translate-x-1/2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          baixa ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 rounded-[18px] bg-white/95 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.25)] backdrop-blur">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#183A51]">
            <Image src="/LOGO LUMIA/icon-teal.png" alt="" width={22} height={22} />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-[13px] font-semibold text-[#183A51]">Pix recebido · R$ 1.068,00</span>
            <span className="block text-[12px] text-[#183A51]/60">Parcela baixada no financeiro · cai em D+1</span>
          </span>
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-5 sm:p-7 lg:flex-row lg:items-end lg:gap-4">
        <div className="max-w-[300px] lg:max-w-[250px] lg:self-end">
          <Etapa n={4} tom="vidro">Lumia Checkout</Etapa>
          <Titulo claro>
            Cobra no WhatsApp.
            <br /> Recebe no Pix.
          </Titulo>
          <Sub claro>Link de pagamento, Pix ou cartão em até 18x. A baixa é automática e a Lumia não cobra taxa.</Sub>
        </div>

        {/* celular com a página de pagamento */}
        <div className="mx-auto w-[224px] shrink-0 rounded-[34px] bg-[#0d1a28] p-[7px] shadow-[0_30px_70px_rgba(0,0,0,0.45)] lg:mx-0">
          <div className="relative h-[336px] overflow-hidden rounded-[28px] bg-white">
            <div className="mx-auto mt-2 h-[18px] w-[76px] rounded-full bg-[#0d1a28]" />
            {!pago ? (
              <div className="px-4 pt-3">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold text-[#183A51]/55">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>
                  Pagamento seguro · Bella Estética
                </p>
                <p className="mt-2 text-[11px] text-[#183A51]/60">Pacote Laser Axila · 10 sessões</p>
                <p className="text-[26px] font-semibold tracking-[-0.03em] text-[#183A51] tabular-nums">R$ 1.068,00</p>
                <div className="mt-2 grid grid-cols-3 gap-1 text-center text-[10px] font-semibold">
                  <span className="rounded-full bg-[#4CB794] py-1 text-white">Pix</span>
                  <span className="rounded-full bg-[#183A51]/8 py-1 text-[#183A51]/60">Cartão 18x</span>
                  <span className="rounded-full bg-[#183A51]/8 py-1 text-[#183A51]/60">Boleto</span>
                </div>
                <div className="mx-auto mt-2.5 grid w-[110px] grid-cols-[repeat(12,1fr)] gap-[1.5px] rounded-[10px] border border-[#183A51]/10 p-2">
                  {Array.from({ length: 144 }, (_, i) => (
                    <span key={i} className={`aspect-square rounded-[1px] ${QR[i % QR.length] === "1" ? "bg-[#183A51]" : "bg-transparent"}`} />
                  ))}
                </div>
                <span
                  className={`mt-3 block rounded-full py-2.5 text-center text-[12px] font-semibold text-white transition-colors ${
                    abrindo ? "bg-[#2f8f6f]" : "bg-[#4CB794]"
                  }`}
                >
                  {abrindo ? "Confirmando pagamento…" : "Copiar código Pix"}
                </span>
              </div>
            ) : (
              <div className="flex h-[300px] animate-[nova-msg_0.4s_ease-out] flex-col items-center justify-center px-5 text-center">
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#4CB794] text-white">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#4CB794]/40 [animation-iteration-count:2]" />
                  <Check size={36} className="relative" />
                </span>
                <p className="mt-5 text-[18px] font-semibold text-[#183A51]">Pagamento aprovado</p>
                <p className="mt-1 text-[13px] text-[#183A51]/60 tabular-nums">R$ 1.068,00 via Pix</p>
                <p className="mt-4 rounded-full bg-[#4CB794]/12 px-3 py-1.5 text-[11px] font-semibold text-[#2f8f6f]">10 sessões liberadas</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ── 5. Sessão registrada (foto) ────────────────────────────── */
function CardSessao({ passo }: { passo: number }) {
  const feita = passo >= 11;
  return (
    <article className="relative min-h-[460px] overflow-hidden rounded-[28px] bg-[#8A9A7B] lg:col-span-3 lg:min-h-0">
      <Image src="/images/nova/procedimento.jpg" alt="Esteticista realizando um procedimento facial" fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover object-[55%_40%]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/0 via-40% to-black/40" />
      <div className="absolute left-5 right-5 top-5 sm:left-7 sm:top-7">
        <Etapa n={5} tom="vidro">Atendimento</Etapa>
        <Titulo claro>Sem papel, sem caderno</Titulo>
      </div>
      <div className="absolute inset-x-3 bottom-3 rounded-[18px] bg-white/95 p-4 backdrop-blur">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold text-[#183A51]">Juliana R. · Laser</p>
          <p className="text-[12px] font-semibold tabular-nums text-[#183A51]/55">{feita ? 1 : 0}/10</p>
        </div>
        <div className="mt-2 flex gap-1">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i === 0 && feita ? "bg-[#4CB794]" : "bg-[#183A51]/10"}`} />
          ))}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {["Ficha assinada", "Estoque baixado"].map((t) => (
            <span
              key={t}
              className={`flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold transition-colors duration-500 ${
                feita ? "bg-[#4CB794]/12 text-[#2f8f6f]" : "bg-[#183A51]/5 text-[#183A51]/35"
              }`}
            >
              <Check /> {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ── 6. A paciente volta ────────────────────────────────────── */
function CardVolta({ passo }: { passo: number }) {
  const lembrete = passo >= 12;
  return (
    <article className="flex flex-col rounded-[28px] bg-[#F4EDE4] p-5 sm:p-7 lg:col-span-4">
      <Etapa n={6}>Retorno automático</Etapa>
      <Titulo>A paciente volta sozinha</Titulo>
      <Sub>Sessão pendente vira lembrete no WhatsApp. Ninguém some no meio do tratamento.</Sub>
      <div className="mt-auto pt-5">
        <div className="mb-2 flex items-center justify-between rounded-[14px] bg-white/80 px-3 py-2.5">
          <span className="text-[13px] font-semibold text-[#183A51]">Juliana R. · Laser Axila</span>
          <span className="rounded-full bg-[#C9754F]/15 px-2 py-0.5 text-[11px] font-semibold text-[#a4532f]">9 sessões pendentes</span>
        </div>
        <div className="flex min-h-[148px] flex-col justify-end gap-1.5 rounded-[18px] bg-[#EFEAE2] p-3">
          {!lembrete && <p className="self-center pb-8 text-[12px] text-[#1D1D1D]/40">A Lumia avisa no dia certo</p>}
          {lembrete && (
            <p className="max-w-[300px] animate-[nova-msg_0.35s_ease-out] self-start rounded-[12px] rounded-tl-[3px] bg-white px-3 py-2 text-[13px] leading-[1.4] text-[#1D1D1D] shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
              Oi, Juliana! Sua 2ª sessão de laser já pode ser agendada. Quer manter sexta às 14:30? 💚
            </p>
          )}
          {passo >= 13 && (
            <p className="animate-[nova-msg_0.35s_ease-out] self-end rounded-[12px] rounded-tr-[3px] bg-[#D9FDD3] px-3 py-2 text-[13px] text-[#1D1D1D] shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
              Pode sim! 🙌
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
