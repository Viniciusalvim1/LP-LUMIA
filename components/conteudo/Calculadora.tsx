"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SIGNUP_URL } from "@/components/nova/links";
import { calculadoraPorSlug, type Campo, type Formato } from "@/content/conteudo/calculadoras";
import { track } from "@/lib/analytics";
import { withCampaignParams } from "@/lib/utm";
import estilos from "./Calculadora.module.css";

const LIMITE = 1_000_000_000;

function formatar(v: number, f: Formato) {
  if (f === "moeda") {
    return v.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: Number.isInteger(v) ? 0 : 2,
    });
  }
  const n = v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  return f === "percentual" ? `${n}%` : n;
}

// Aceita o que a pessoa costuma digitar: "1200", "1.200", "1.200,50", "4,5".
function lerNumero(texto: string) {
  let t = texto.replace(/[^\d.,]/g, "");
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  return Number(t) || 0;
}

const limitar = (v: number, c: Campo) => Math.min(Math.max(v, 0), c.formato === "percentual" ? 100 : LIMITE);

function CampoNumero({ campo, valor, onChange }: { campo: Campo; valor: number; onChange: (v: number) => void }) {
  // enquanto digita, mostra o texto cru; fora do foco, o valor formatado
  const [rascunho, setRascunho] = useState<string | null>(null);
  const min = campo.min ?? 0;
  const preenchido = Math.min(Math.max((valor - min) / (campo.max - min), 0), 1) * 100;
  const id = `campo-${campo.id}`;

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-[16px] leading-snug text-[#183A51] sm:text-[17px]">
          {campo.rotulo}
        </label>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={rascunho ?? formatar(valor, campo.formato)}
          onFocus={(e) => {
            const el = e.currentTarget;
            setRascunho(String(valor).replace(".", ","));
            requestAnimationFrame(() => el.select());
          }}
          onChange={(e) => {
            setRascunho(e.target.value);
            onChange(limitar(lerNumero(e.target.value), campo));
          }}
          onBlur={() => setRascunho(null)}
          onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
          className="w-[128px] shrink-0 rounded-[14px] border-2 border-transparent bg-white px-3 py-2 text-right text-[18px] sm:px-4 sm:text-[20px] font-semibold text-[#183A51] outline-none transition-colors hover:border-[#183A51]/10 focus:border-[#4CB794] sm:w-[170px]"
        />
      </div>
      <input
        type="range"
        aria-label={campo.rotulo}
        aria-valuetext={formatar(valor, campo.formato)}
        min={min}
        max={campo.max}
        step={campo.passo}
        value={Math.min(valor, campo.max)}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`${estilos.range} mt-4`}
        style={{ "--preenchido": `${preenchido}%` } as React.CSSProperties}
      />
      {campo.ajuda && <p className="mt-3 text-[14px] leading-snug text-[#183A51]/65">{campo.ajuda}</p>}
    </div>
  );
}

function Painel({ slug, iniciais }: { slug: string; iniciais?: URLSearchParams }) {
  const calc = calculadoraPorSlug(slug)!;
  const [valores, setValores] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      calc.campos.map((c) => {
        const daUrl = iniciais?.get(c.id);
        const n = daUrl ? Number(daUrl) : NaN;
        return [c.id, Number.isFinite(n) ? limitar(n, c) : c.padrao];
      }),
    ),
  );
  const [copia, setCopia] = useState<"ok" | "erro" | null>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const saidas = calc.calcular(valores);

  // repassa utm/gclid/fbclid ao cadastro, como no menu
  useEffect(() => {
    if (cta.current) cta.current.href = withCampaignParams(SIGNUP_URL);
  }, []);

  // o link leva só os números da conta, para quem abrir ver o mesmo resultado
  const link = () => {
    const q = new URLSearchParams(calc.campos.map((c) => [c.id, String(valores[c.id])]));
    return `${window.location.origin}${window.location.pathname}?${q}`;
  };

  async function copiar() {
    try {
      await navigator.clipboard.writeText(link());
      setCopia("ok");
      track("cta_click", { location: "calculadora-copiar-link", slug });
    } catch {
      window.history.replaceState(null, "", link());
      setCopia("erro");
    }
    setTimeout(() => setCopia(null), 4000);
  }

  return (
    <div className="grid gap-3 lg:grid-cols-2 lg:items-start">
      <form className="rounded-[28px] bg-[#F3F6F8] p-6 sm:p-9" onSubmit={(e) => e.preventDefault()}>
        <h2 className="text-[clamp(26px,3vw,36px)] font-semibold leading-[1.1] tracking-[-0.035em] text-[#183A51]">
          Troque pelos seus números.
        </h2>
        <p className="mt-2 text-[14px] text-[#183A51]/55">Arraste ou digite. Os valores iniciais são só um exemplo.</p>
        <div className="mt-8 space-y-9">
          {calc.campos.map((c) => (
            <CampoNumero key={c.id} campo={c} valor={valores[c.id]} onChange={(v) => setValores((a) => ({ ...a, [c.id]: v }))} />
          ))}
        </div>
      </form>

      <div className="rounded-[28px] bg-[#183A51] p-6 text-white sm:p-9 lg:sticky lg:top-[100px]">
        <div aria-live="polite">
          {typeof saidas === "string" ? (
            <p className="text-[19px] leading-[1.6]">{saidas}</p>
          ) : (
            <>
              {saidas.filter((s) => s.destaque).map((s) => (
                <div key={s.rotulo}>
                  <p className="text-[15px] text-white/65">{s.rotulo}</p>
                  <p className="mt-1 break-words text-[clamp(40px,5.5vw,72px)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#7FE0BF]">
                    {formatar(Math.round(s.valor * 100) / 100, s.formato)}
                  </p>
                </div>
              ))}
              <dl className="mt-6 rounded-[22px] bg-white px-5 text-[#183A51]">
                {saidas.filter((s) => !s.destaque).map((s) => (
                  <div key={s.rotulo} className="flex items-center justify-between gap-4 border-t border-[#183A51]/8 py-4 first:border-0">
                    <dt className="text-[15px] leading-snug">{s.rotulo}</dt>
                    <dd className="shrink-0 text-[18px] font-semibold">{formatar(Math.round(s.valor * 100) / 100, s.formato)}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>

        <p className="mt-5 text-[13px] leading-[1.6] text-white/55">
          Estimativa calculada com os números que você informou e as premissas abaixo. Não é promessa de resultado.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={copiar}
            className="cursor-pointer rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#183A51] transition-transform hover:-translate-y-0.5"
          >
            {copia === "ok" ? "Link copiado ✓" : "Copiar link deste resultado"}
          </button>
          <Link
            href="/calculadoras"
            className="rounded-full bg-white/10 px-6 py-3.5 text-center text-[15px] font-semibold text-white transition-colors hover:bg-white/15"
          >
            Ver as outras calculadoras ›
          </Link>
        </div>
        {copia === "erro" && (
          <p role="status" className="mt-3 text-[13px] text-white/75">
            Não foi possível copiar. O link com o resultado está na barra de endereço.
          </p>
        )}

        <div className="mt-7 border-t border-white/12 pt-6">
          <p className="text-[18px] font-semibold leading-snug">Quer esses números saindo sozinhos?</p>
          <p className="mt-1 text-[14px] leading-[1.6] text-white/65">
            A Lumia junta agenda, vendas e financeiro da clínica no mesmo lugar.
          </p>
          <a
            ref={cta}
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-local={`calculadora-${slug}`}
            className="mt-4 block rounded-full bg-[#4CB794] px-6 py-4 text-center text-[16px] font-semibold text-white transition-colors hover:bg-[#43a584]"
          >
            Testar a Lumia grátis
          </a>
        </div>
      </div>
    </div>
  );
}

function ComUrl({ slug }: { slug: string }) {
  const params = useSearchParams();
  return <Painel slug={slug} iniciais={new URLSearchParams(params.toString())} />;
}

// Recebe só o slug: a função de cálculo não atravessa a fronteira servidor → cliente.
// O Suspense mantém a página estática: o HTML sai com o exemplo e o navegador
// aplica os números do link.
export default function Calculadora({ slug }: { slug: string }) {
  return (
    <Suspense fallback={<Painel slug={slug} />}>
      <ComUrl slug={slug} />
    </Suspense>
  );
}
