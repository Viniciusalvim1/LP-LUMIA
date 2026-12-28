import Image from "next/image";
import { SIGNUP_URL } from "./links";
import SectionHead from "./SectionHead";

// Seção 7 (StoryBrand): plano em 3 passos + redução de risco.
const PASSOS = [
  {
    quando: "Hoje",
    titulo: "Crie sua conta",
    texto: "Sem cartão de crédito. Você tem 7 dias para usar tudo, com a equipe toda.",
  },
  {
    quando: "Em até 2 horas",
    titulo: "A gente configura com você",
    texto: "Numa chamada com um especialista: serviços, profissionais, agenda e o seu WhatsApp conectado.",
  },
  {
    quando: "No mesmo dia",
    titulo: "A clínica começa a operar",
    texto: "A migração dos pacientes, do histórico e da agenda fica por nossa conta. A equipe aprende na Lumia Academy, no ritmo dela.",
  },
];

const RISCO = ["Sem taxa de implantação", "Sem fidelidade nem multa", "Suporte humano todos os dias", "Migração dos dados inclusa"];

export default function Implantacao() {
  return (
    <section id="implantacao" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <SectionHead title={<>Trocar de sistema sem parar a clínica</>}>
          O medo de toda troca é perder dados e ver a recepção travada. Por isso a implantação é com a gente, do primeiro
          cadastro ao treinamento.
        </SectionHead>

        <ol className="relative grid gap-3 lg:grid-cols-3">
          {/* linha do tempo */}
          <span aria-hidden="true" className="absolute left-[27px] top-6 bottom-6 w-px bg-[#183A51]/12 lg:left-6 lg:right-6 lg:top-[27px] lg:bottom-auto lg:h-px lg:w-auto" />
          {PASSOS.map((p, i) => (
            <li key={p.quando} className="relative flex gap-5 lg:flex-col">
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#183A51] text-[18px] font-semibold text-white ring-8 ring-white">
                {i + 1}
              </span>
              <div className="flex-1 rounded-[28px] bg-[#F3F6F8] p-6 sm:p-7">
                <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#4CB794]">{p.quando}</p>
                <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#183A51] sm:text-[26px]">{p.titulo}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-[#183A51]/65 sm:text-[16px]">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-12">
          <Foto src="/images/nova/dona-clinica.jpg" alt="Dona de clínica de estética sorrindo na recepção" chip="Você cuida da clínica" pos="object-[50%_20%]" className="lg:col-span-3" />
          <Foto src="/images/nova/recepcao.jpg" alt="Recepcionista usando o sistema no tablet" chip="A equipe aprende na Lumia Academy" pos="object-[40%_30%]" className="lg:col-span-4" />

          <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-[#F4EDE4] p-6 sm:p-8 md:col-span-2 lg:col-span-5">
            <div>
              <p className="text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#183A51] sm:text-[26px]">
                Sem risco para testar, sem amarra para ficar
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {RISCO.map((r) => (
                  <li key={r} className="flex items-center gap-2 text-[15px] font-medium text-[#183A51]/80">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#4CB794] text-white">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={SIGNUP_URL}
              data-local="nova-implantacao"
              className="self-start rounded-full bg-[#183A51] px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#1f4a66]"
            >
              Começar o teste grátis
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Foto({ src, alt, chip, pos, className = "" }: { src: string; alt: string; chip: string; pos: string; className?: string }) {
  return (
    <div className={`relative min-h-[340px] overflow-hidden rounded-[28px] bg-[#C9754F] ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width:1024px) 30vw, (min-width:768px) 50vw, 100vw" className={`object-cover ${pos}`} />
      <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3.5 py-2 text-[13px] font-semibold text-[#183A51] backdrop-blur">{chip}</span>
    </div>
  );
}
