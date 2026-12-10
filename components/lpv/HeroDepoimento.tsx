import type { Depoente } from "@/content/lp-depoimentos";
import { SIGNUP_URL } from "@/components/nova/links";
import VideoDepoimento from "./VideoDepoimento";
import { whatsDepoimento } from "./whats";

// Topo da LP de depoimento: a mesma pessoa e a mesma promessa do anúncio.
// No celular o texto e o botão vêm primeiro (quem chegou já viu o vídeo);
// no computador, texto à esquerda e o vídeo em pé à direita.
export default function HeroDepoimento({ d }: { d: Depoente }) {
  return (
    <section id="inicio" className="px-3 pt-3 sm:px-4" style={{ fontFamily: "var(--font-display)" }}>
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#0d1f2d] px-5 pb-12 pt-28 sm:rounded-[36px] sm:px-10 sm:pb-16 sm:pt-32 lg:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_80%_40%,rgba(76,183,148,0.18),transparent_70%),radial-gradient(ellipse_50%_50%_at_10%_0%,rgba(127,224,191,0.08),transparent_70%)]" />

        <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-[13px] text-white/85 ring-1 ring-white/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.poster} alt="" className="h-7 w-7 rounded-full object-cover object-top" />
              <span>
                Depoimento de <strong className="font-semibold text-white">{d.nome}</strong>
                <span className="hidden sm:inline"> · {d.papel}</span>
              </span>
            </p>

            <h1 className="mt-6 text-[clamp(32px,3.9vw,56px)] font-semibold leading-[1.04] tracking-[-0.04em] text-white">
              {d.titulo}
            </h1>
            <p className="mt-5 max-w-[600px] text-[16px] leading-[1.6] text-white/75 sm:text-[18px]">{d.subtitulo}</p>

            <figure className="mt-7 max-w-[600px] border-l-2 border-[#4CB794] pl-5">
              <blockquote className="text-[17px] font-medium leading-[1.45] text-[#7FE0BF] sm:text-[19px]">“{d.frase}”</blockquote>
              <figcaption className="mt-2 text-[13px] text-white/60">
                {d.nome}, {d.papel}
              </figcaption>
            </figure>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsDepoimento(d)}
                target="_blank"
                rel="noopener noreferrer"
                data-local="lpv-hero"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-4 text-[15px] font-semibold text-[#183A51] sm:px-7 sm:text-[16px] transition-transform hover:-translate-y-0.5"
              >
                <IconeWhats />
                Ver a Lumia na minha clínica
              </a>
              <a
                href={SIGNUP_URL}
                data-local="lpv-hero"
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-7 py-4 text-[16px] font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
              >
                Testar 7 dias grátis
              </a>
            </div>
            <p className="mt-3 text-[13px] text-white/55">Demonstração pelo WhatsApp, com os dados da sua clínica. Sem fidelidade.</p>
          </div>

          <div>
            <VideoDepoimento src={d.video} poster={d.poster} nome={d.nome} legendado={d.legendado} />
            {d.vinculo && <p className="mx-auto mt-3 max-w-[340px] text-center text-[12px] leading-[1.5] text-white/50">{d.nome}: {d.vinculo}</p>}
          </div>
        </div>

        {d.fatos.length > 0 && (
          <ul className="relative mx-auto mt-12 grid max-w-[1240px] gap-px overflow-hidden rounded-[20px] bg-white/10 ring-1 ring-white/10 sm:grid-cols-3">
            {d.fatos.map((f) => (
              <li key={f.valor} className="bg-[#0d1f2d] px-6 py-5">
                <p className="text-[26px] font-semibold tracking-[-0.03em] text-white">{f.valor}</p>
                <p className="mt-1 text-[14px] leading-[1.45] text-white/60">{f.texto}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function IconeWhats({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.4 9.4 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.44 9.43M20.08 3.9A11.3 11.3 0 0 0 12.05.6C5.8.6.7 5.7.7 11.95c0 2 .52 3.95 1.52 5.67L.6 23.4l5.92-1.55a11.3 11.3 0 0 0 5.42 1.38h.01c6.26 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}
