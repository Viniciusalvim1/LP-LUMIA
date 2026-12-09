import Image from "next/image";
import { company } from "@/lib/site";
import { SIGNUP_URL, WHATSAPP_URL } from "./links";

// CTA final + rodapé num bloco só, com a marca gigante embaixo.
const COLS = [
  {
    title: "Produto",
    links: [
      { label: "Como funciona", href: "/#jornada" },
      { label: "Funcionalidades", href: "/funcionalidades" },
      { label: "Planos", href: "/#planos" },
      { label: "Para clínicas de estética", href: "/sistema-para-clinica-de-estetica" },
    ],
  },
  {
    title: "Conteúdo",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Guias completos", href: "/guias" },
      { label: "Glossário", href: "/glossario" },
      { label: "Calculadoras", href: "/calculadoras" },
      { label: "Modelos e planilhas", href: "/modelos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Afiliados", href: "/afiliados" },
      { label: "Parceiros", href: "/parceiros" },
    ],
  },
  {
    title: "Suporte",
    links: [
      { label: "Falar no WhatsApp", href: WHATSAPP_URL },
      { label: "contato@lumiaclin.com.br", href: "mailto:contato@lumiaclin.com.br" },
      { label: "Instagram", href: "https://www.instagram.com/lumiaclin" },
    ],
  },
];

export default function NovaFooter() {
  return (
    <footer className="px-3 pb-3 sm:px-4 sm:pb-4" style={{ fontFamily: "var(--font-display)" }}>
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#183A51] px-6 pt-12 text-white sm:rounded-[36px] sm:px-12 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1.03] tracking-[-0.045em]">
              Teste a Lumia
              <br /> na sua clínica
            </h2>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] text-white/70 sm:text-[19px]">
              Agenda, vendas, financeiro e WhatsApp no mesmo lugar. A gente configura com você em até 2 horas,
              e você cancela quando quiser.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-local="nova-cta-final"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-[16px] font-semibold text-[#183A51] transition-transform hover:-translate-y-0.5"
              >
                Testar grátis
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-local="nova-cta-final"
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-7 py-4 text-[16px] font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/15"
              >
                Falar com um especialista
              </a>
            </div>
          </div>

          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="mb-4 text-[14px] text-white/45">{c.title}</p>
                <ul className="space-y-3 text-[15px] sm:text-[16px]">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="break-words text-white/90 transition-colors hover:text-[#4CB794]">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-8 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          {/* marca gigante */}
          {/* marca gigante: o pingo do "i" vira a lua da Lumia, flutuando */}
          <p
            aria-hidden="true"
            className="select-none pb-6 text-[clamp(110px,22vw,320px)] font-semibold leading-[0.8] tracking-[-0.06em] text-white sm:pb-10"
          >
            Lum
            <span className="relative inline-block">
              i
              <span className="absolute left-1/2 top-[-0.08em] flex h-[0.42em] w-[0.42em] -translate-x-1/2 items-center justify-center rounded-full bg-[#183A51]">
                <Image
                  src="/LOGO LUMIA/icon-teal.png"
                  alt=""
                  width={160}
                  height={160}
                  className="h-[0.34em] w-[0.34em] animate-[nova-lua_6s_ease-in-out_infinite] drop-shadow-[0_0_0.12em_rgba(76,183,148,0.55)] motion-reduce:animate-none"
                />
              </span>
            </span>
            a
          </p>

          <div className="pb-8 text-[13px] text-white/55 lg:pb-12 lg:text-right">
            <div className="mb-3 flex flex-wrap gap-5 lg:justify-end">
              <a href="/privacidade" className="text-white/80 hover:text-white">Política de Privacidade</a>
              <a href="/termos" className="text-white/80 hover:text-white">Termos de Uso</a>
            </div>
            <p>
              © {new Date().getFullYear()} Lumia · CNPJ {company.cnpj}
            </p>
            <p>
              {company.city}/{company.state}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
