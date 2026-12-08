"use client";

import { useEffect, useRef, useState } from "react";
import { WHATSAPP_URL } from "./links";

// Seção 9: dúvidas como uma conversa de WhatsApp de verdade. A pessoa abre o
// menu de dúvidas, a pergunta sai como mensagem dela, a Lumia fica
// "digitando…" e a resposta chega.
const FAQ = [
  {
    p: "Já uso outro sistema. Vou perder meus dados?",
    r: "Não. A nossa equipe migra seus pacientes, o histórico e a agenda com você. A clínica não para durante a troca.",
  },
  {
    p: "Dá para usar o mesmo número de WhatsApp da clínica?",
    r: "Dá. Todo plano já inclui 1 número conectado. Se quiser mais um, por exemplo um para vendas e outro para a recepção, é R$ 49,90/mês por número.",
  },
  {
    p: "Tem fidelidade ou multa para cancelar?",
    r: "Nenhuma. O plano é mensal e você cancela quando quiser.",
  },
  {
    p: "Pago alguma taxa para começar?",
    r: "Não. Não tem taxa de implantação e o teste de 14 dias não pede cartão.",
  },
  {
    p: "Para usar o Lumia Checkout preciso trocar de maquininha?",
    r: "Não precisa. O Checkout funciona por link e Pix pelo WhatsApp. Se quiser, a Netcred também tem maquininha própria. A Lumia não cobra taxa sobre os seus recebimentos.",
  },
  {
    p: "Quando o dinheiro cai na conta?",
    r: "Pix em D+1, boleto em D+2 e cartão em D+30. Com a antecipação automática o cartão chega em poucos dias, sujeito à aprovação da Netcred.",
  },
  {
    p: "E se a IA responder besteira para a paciente?",
    r: "Os agentes seguem as regras e os limites que você define. Quando a paciente pede uma pessoa, fala de desconto, saúde ou reclamação, ou quando a IA não sabe responder, ela chama alguém da equipe na hora.",
  },
  {
    p: "Minha equipe não é muito de tecnologia. Vai conseguir usar?",
    r: "Vai. A configuração é feita com a gente, a equipe aprende na Lumia Academy e o suporte responde todos os dias.",
  },
  {
    p: "Como funciona o teste grátis?",
    r: "Você cria a conta, usa todos os módulos por 14 dias e decide depois. Se não fizer sentido, é só não assinar.",
  },
];

type Msg = { de: "lumia" | "voce"; texto: string; hora: string };

const agora = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

export default function FaqChat() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { de: "lumia", texto: "Oi! Aqui é a equipe Lumia 👋 Escolha uma dúvida no menu que eu te respondo agora.", hora: "" },
  ]);
  const [digitando, setDigitando] = useState(false);
  const [menu, setMenu] = useState(false);
  const [feitas, setFeitas] = useState<number[]>([]);
  const corpoRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // rola só o chat (não a página) até a última mensagem
  useEffect(() => {
    const c = corpoRef.current;
    if (c) c.scrollTo({ top: c.scrollHeight, behavior: "smooth" });
  }, [msgs, digitando]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  const perguntar = (i: number) => {
    if (digitando) return;
    setMenu(false);
    setFeitas((f) => (f.includes(i) ? f : [...f, i]));
    setMsgs((m) => [...m, { de: "voce", texto: FAQ[i].p, hora: agora() }]);
    const espera = Math.min(2200, 900 + FAQ[i].r.length * 6); // resposta maior "demora" mais para digitar
    timers.current.push(
      setTimeout(() => setDigitando(true), 450),
      setTimeout(() => {
        setDigitando(false);
        setMsgs((m) => [...m, { de: "lumia", texto: FAQ[i].r, hora: agora() }]);
      }, 450 + espera),
    );
  };

  const nenhumaAinda = feitas.length === 0;
  // sugestões no fim da conversa: as próximas 3 que ainda não foram feitas
  const proximas = FAQ.map((_, i) => i).filter((i) => !feitas.includes(i)).slice(0, 3);

  return (
    <section id="duvidas" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16">
          <div className="px-2 sm:px-6">
            <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#4CB794]">Dúvidas frequentes</p>
            <h2 className="mt-3 text-[clamp(34px,5vw,68px)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#183A51]">
              Pergunta.
              <br /> A gente responde.
            </h2>
            <p className="mt-5 max-w-[460px] text-[17px] leading-[1.6] text-[#183A51]/65">
              As dúvidas que mais chegam no nosso WhatsApp antes de alguém começar. Escolha a sua no chat ao lado e veja a
              resposta na hora.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-local="nova-faq"
                className="inline-flex items-center gap-2 rounded-full bg-[#183A51] px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#1f4a66]"
              >
                Falar com uma pessoa
              </a>
              <span className="text-[14px] text-[#183A51]/55">Suporte humano todos os dias</span>
            </div>
          </div>

        <div className="flex h-[600px] w-full flex-col overflow-hidden rounded-[28px] bg-[#EFEAE2] shadow-[0_30px_80px_-30px_rgba(24,58,81,0.35)] ring-1 ring-[#183A51]/10 sm:h-[640px]">
          {/* cabeçalho */}
          <div className="flex items-center gap-3 bg-[#183A51] px-5 py-4 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4CB794] text-[16px] font-semibold">L</span>
            <span className="flex-1">
              <span className="block text-[16px] font-semibold">Lumia</span>
              <span className="block text-[13px] text-white/60" aria-live="polite">
                {digitando ? <span className="text-[#7fe0bd]">digitando…</span> : "online"}
              </span>
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-local="nova-faq"
              className="rounded-full bg-white/10 px-3.5 py-2 text-[13px] font-semibold transition hover:bg-white/15"
            >
              Falar com uma pessoa
            </a>
          </div>

          {/* conversa */}
          <div ref={corpoRef} className="flex-1 space-y-2 overflow-y-auto px-3 py-4 sm:px-5" aria-live="polite">
            {msgs.map((m, i) => (
              <Balao key={i} m={m}>
                {i === 0 && (
                  <button
                    type="button"
                    onClick={() => setMenu(true)}
                    className="mt-2 flex w-full items-center justify-center gap-2 border-t border-black/5 pt-2.5 text-[14px] font-semibold text-[#1673A3]"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" /></svg>
                    Ver dúvidas
                  </button>
                )}
              </Balao>
            ))}
            {digitando && (
              <div className="mr-auto flex w-fit items-center gap-1 rounded-[14px] rounded-tl-[4px] bg-white px-4 py-3.5 shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
                <span className="sr-only">Lumia está digitando</span>
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-[#183A51]/40" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            )}
            {!digitando && proximas.length > 0 && (
              <div className="flex flex-col items-end gap-1.5 pt-2">
                <p className="text-[12px] text-[#1D1D1D]/45">{nenhumaAinda ? "Toque numa dúvida" : "Outras dúvidas"}</p>
                {proximas.map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => perguntar(i)}
                    className="max-w-[85%] animate-[nova-msg_0.25s_ease-out] rounded-full border border-[#4CB794]/50 bg-white/70 px-4 py-2 text-left text-[14px] font-medium text-[#2f8f6f] transition hover:bg-white"
                  >
                    {FAQ[i].p}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* barra de baixo: o menu suspenso de dúvidas */}
          <div className="relative bg-[#F0F2F5] px-3 py-3">
            {menu && (
              <>
                <button type="button" aria-label="Fechar menu de dúvidas" className="fixed inset-0 z-10 cursor-default" onClick={() => setMenu(false)} />
                <div className="absolute inset-x-3 bottom-full z-20 mb-2 max-h-[380px] overflow-y-auto rounded-[18px] bg-white py-2 shadow-[0_12px_40px_rgba(24,58,81,0.22)]">
                  <p className="px-4 pb-1 pt-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#183A51]/45">Escolha sua dúvida</p>
                  <ul>
                    {FAQ.map((f, i) => {
                      const feita = feitas.includes(i);
                      return (
                        <li key={f.p}>
                          <button
                            type="button"
                            onClick={() => perguntar(i)}
                            className="flex w-full items-center gap-3 px-4 py-3 text-left text-[15px] leading-[1.35] text-[#1D1D1D] transition hover:bg-[#F3F6F8]"
                          >
                            <span className="flex-1">{f.p}</span>
                            {feita && (
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4CB794" strokeWidth="3" aria-label="já respondida"><path d="M5 12l5 5L20 7" /></svg>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </>
            )}
            <button
              type="button"
              onClick={() => setMenu((v) => !v)}
              disabled={digitando}
              aria-expanded={menu}
              aria-haspopup="true"
              className="relative flex w-full items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-left shadow-[0_1px_1px_rgba(0,0,0,0.06)] transition disabled:opacity-60"
            >
              <span className="flex-1 text-[15px] text-[#1D1D1D]/55">
                {digitando ? "Aguarde a resposta…" : nenhumaAinda ? "Toque para escolher uma dúvida" : "Escolher outra dúvida"}
              </span>
              <span className={`relative flex h-10 w-10 items-center justify-center rounded-full bg-[#4CB794] text-white transition-transform ${menu ? "rotate-180" : ""}`}>
                {nenhumaAinda && !menu && <span className="absolute inset-0 animate-ping rounded-full bg-[#4CB794]/50 motion-reduce:animate-none" />}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" className="relative" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
              </span>
            </button>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

function Balao({ m, children }: { m: Msg; children?: React.ReactNode }) {
  const voce = m.de === "voce";
  return (
    <div
      className={`w-fit max-w-[85%] animate-[nova-msg_0.25s_ease-out] rounded-[14px] px-3.5 pb-1.5 pt-2.5 text-[15px] leading-[1.45] text-[#1D1D1D] shadow-[0_1px_1px_rgba(0,0,0,0.06)] ${
        voce ? "ml-auto rounded-tr-[4px] bg-[#D9FDD3]" : "mr-auto rounded-tl-[4px] bg-white"
      }`}
    >
      <p>
        {m.texto}
        {m.hora && (
          <span className="float-right ml-3 mt-1.5 flex items-center gap-1 text-[11px] text-[#1D1D1D]/45">
            {m.hora}
            {voce && (
              <svg width="16" height="11" viewBox="0 0 16 11" fill="none" stroke="#53BDEB" strokeWidth="1.6" aria-label="lida"><path d="M1 6l3 3 6-7M6 9l1 .5L14 2" /></svg>
            )}
          </span>
        )}
      </p>
      {children}
    </div>
  );
}
