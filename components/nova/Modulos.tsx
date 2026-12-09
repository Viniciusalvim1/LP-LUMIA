"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { featureCategories } from "@/content/features";
import SectionHead from "./SectionHead";

// Seção 4: módulos em abas, cada uma com o vídeo real do produto.
// A aba troca sozinha quando o vídeo termina (ou após MAX_MS, o que vier
// primeiro, medido no mesmo laço da barra de progresso); se a pessoa
// clicar numa aba, a troca automática para.
const MAX_MS = 14000;

const TABS = [
  {
    id: "agenda",
    nome: "Agenda",
    titulo: "Agenda que confirma sozinha",
    texto: "Visão por dia, semana e mês, por profissional. A paciente recebe o lembrete no WhatsApp e confirma com um toque.",
    itens: ["Arrastar e soltar para remarcar", "Bloqueios e horários por profissional", "Intervalo mínimo entre sessões"],
    video: "demos/agenda",
  },
  {
    id: "funil",
    nome: "Funil de vendas",
    titulo: "Nenhum lead esfria no WhatsApp",
    texto: "Cada conversa vira um card no funil, com etapa, responsável e histórico. Você vê quem está perto de fechar.",
    itens: ["WhatsApp e Instagram no mesmo inbox", "Leads de anúncio entram sozinhos", "Orçamento direto no card"],
    video: "demos/funil",
  },
  {
    id: "pacotes",
    nome: "Pacotes e vendas",
    titulo: "Vendeu o pacote, as sessões já existem",
    texto: "A venda gera as sessões, o contrato e as parcelas de uma vez. Sessão pendente nunca mais some no caderno.",
    itens: ["Sessões controladas por paciente", "Comissão de venda e de execução", "Contrato com assinatura digital"],
    video: "demos/venda",
  },
  {
    id: "financeiro",
    nome: "Financeiro",
    titulo: "O financeiro fecha sem planilha",
    texto: "Receitas, despesas, contas a receber e DRE alimentados pelas próprias vendas e atendimentos.",
    itens: ["DRE e fluxo de caixa", "Comissões calculadas", "Cobrança com baixa automática"],
    video: "demos/financeiro",
  },
  {
    id: "atendimento",
    nome: "Fichas e contratos",
    titulo: "Atendimento registrado e assinado",
    texto: "Fichas, anamneses e fotos de antes e depois no prontuário da paciente, com assinatura digital.",
    itens: ["Fichas personalizáveis", "Paciente preenche pelo celular", "Baixa automática de estoque"],
    video: "demos/atendimento",
  },
  {
    id: "ia",
    nome: "Inteligência artificial",
    titulo: "IA que atende e IA que analisa",
    texto: "Agentes de IA respondem no WhatsApp e no Instagram, qualificam o lead e chamam a equipe quando precisa. A Lumia AI responde sobre a clínica e cria peças de divulgação.",
    itens: ["Agentes com regras e limites seus", "Retomada de leads parados", "Entende áudio e imagem"],
    video: "demos/lumia-ai",
  },
];

type Item = { id: string; nome: string; titulo: string; texto: string; itens: string[]; video: string };

// As 6 principais (acima) giram sozinhas. Abaixo delas, na mesma lista
// rolável, o resto do catálogo de /funcionalidades, cada uma com seu vídeo.
const PRINCIPAIS_IDS = new Set(["agenda", "funil", "pacotes", "financeiro", "atendimento"]);
const OUTRAS: { label: string; itens: Item[] }[] = [
  ...featureCategories.map((c) => ({
    label: c.label,
    itens: c.features
      .filter((f) => !PRINCIPAIS_IDS.has(f.id))
      .map((f) => ({
        id: f.id,
        nome: f.name,
        titulo: f.tagline,
        texto: f.description,
        itens: f.canDo.slice(0, 3).map((t) => t.split(/[:(]/)[0].trim()),
        video: f.videoKey ?? "geral",
      })),
  })),
  {
    label: "Pagamentos",
    itens: [
      {
        id: "checkout",
        nome: "Lumia Checkout",
        titulo: "Cobrança com baixa automática",
        texto: "Link de pagamento e Pix pelo WhatsApp, cartão em até 18x e boleto. A parcela fica paga no financeiro sozinha.",
        itens: ["Pix, boleto e cartão", "Baixa automática da parcela", "Sem taxa da Lumia"],
        video: "demos/checkout",
      },
    ],
  },
].filter((g) => g.itens.length > 0);
const TODOS: Item[] = [...TABS, ...OUTRAS.flatMap((g) => g.itens)];

export default function Modulos() {
  const [ativo, setAtivo] = useState(0);
  const [auto, setAuto] = useState(true);
  const [progresso, setProgresso] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const tab = TODOS[ativo];

  // barra de progresso da aba: segue o vídeo, com teto de MAX_MS
  useEffect(() => {
    if (!auto) return;
    const inicio = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const v = videoRef.current;
      const pv = v && v.duration ? v.currentTime / Math.min(v.duration, MAX_MS / 1000) : 0;
      const p = Math.max(pv, (t - inicio) / MAX_MS);
      if (p >= 1) {
        setProgresso(0);
        setAtivo((i) => (i + 1) % TABS.length); // só gira entre as principais
      } else {
        setProgresso(p);
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ativo, auto]);

  const escolher = (i: number) => {
    setAuto(false);
    setAtivo(i);
  };

  return (
    <section id="modulos" className="scroll-mt-24 px-3 py-24 sm:px-4 sm:py-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <SectionHead title={<>Tudo o que a clínica usa, num sistema só</>}>
          Agenda, vendas, financeiro, atendimento e IA conversando entre si. O que acontece num módulo já aparece no outro.
        </SectionHead>

        <div className="grid grid-cols-1 gap-3 rounded-[28px] bg-[#F3F6F8] p-3 sm:p-4 lg:grid-cols-[380px_minmax(0,1fr)]">
          {/* lista rolável: principais + todas as outras */}
          <div className="relative min-w-0 lg:min-h-0">
            <div
              role="tablist"
              aria-label="Funcionalidades da Lumia"
              aria-orientation="vertical"
              className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin] lg:absolute lg:inset-0 lg:flex-col lg:gap-1 lg:overflow-x-visible lg:overflow-y-auto lg:pb-0 lg:pr-1 lg:[mask-image:linear-gradient(180deg,#000_92%,transparent)]"
            >
              <p className="hidden px-5 pb-1 pt-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#183A51]/45 lg:block">Principais</p>
              {TODOS.map((t, i) => {
                const sel = i === ativo;
                const grupo = OUTRAS.find((g) => g.itens[0]?.id === t.id);
                return (
                  <Fragment key={t.id}>
                    {grupo && (
                      <p className="hidden px-5 pb-1 pt-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#183A51]/45 lg:block">
                        {grupo.label}
                      </p>
                    )}
                    <button
                      role="tab"
                      id={`tab-${t.id}`}
                      aria-selected={sel}
                      aria-controls="painel-modulos"
                      onClick={() => escolher(i)}
                      className={`relative shrink-0 overflow-hidden rounded-[16px] px-5 text-left transition-colors ${
                        i < TABS.length ? "py-3.5" : "py-2.5"
                      } ${sel ? "bg-white shadow-[0_1px_2px_rgba(24,58,81,0.06)]" : "hover:bg-white/60"}`}
                    >
                      <span
                        className={`block whitespace-nowrap font-semibold lg:whitespace-normal ${i < TABS.length ? "text-[15px] sm:text-[16px]" : "text-[14px] sm:text-[15px]"} ${
                          sel ? "text-[#183A51]" : "text-[#183A51]/60"
                        }`}
                      >
                        {t.nome}
                      </span>
                      {sel && <span className="mt-1.5 hidden text-[14px] leading-[1.5] text-[#183A51]/65 lg:line-clamp-3">{t.texto}</span>}
                      {sel && auto && i < TABS.length && (
                        <span className="absolute bottom-0 left-0 h-[3px] bg-[#4CB794]" style={{ width: `${progresso * 100}%` }} />
                      )}
                    </button>
                  </Fragment>
                );
              })}
            </div>
          </div>

          {/* painel */}
          <div id="painel-modulos" role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="flex flex-col gap-4 rounded-[22px] bg-white p-4 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#183A51] sm:text-[26px]">{tab.titulo}</h3>
                <p className="mt-1 text-[15px] leading-[1.55] text-[#183A51]/65 lg:hidden">{tab.texto}</p>
              </div>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#0d1a28]">
              <video
                key={tab.video}
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                playsInline
                preload="metadata"
                poster={`/videos/${tab.video}-poster.jpg`}
              >
                <source src={`/videos/${tab.video}.webm`} type="video/webm" />
                <source src={`/videos/${tab.video}.mp4`} type="video/mp4" />
              </video>
            </div>
            <ul className="flex flex-wrap gap-2">
              {tab.itens.map((it) => (
                <li key={it} className="flex items-center gap-1.5 rounded-full bg-[#4CB794]/12 px-3 py-1.5 text-[13px] font-semibold text-[#2f8f6f]">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
