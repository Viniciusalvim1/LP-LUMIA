import Image from "next/image";
import VideoDepoimento from "@/components/lpv/VideoDepoimento";
import { IconeWhats } from "@/components/lpv/HeroDepoimento";
import { whatsDepoimento } from "@/components/lpv/whats";
import { OFERTA, type Historia } from "@/components/lpv2/historias";

// Primeira tela. No celular: título curto, o vídeo logo abaixo e o botão
// (quem chega do anúncio precisa reconhecer o rosto antes de rolar). No
// computador: texto à esquerda, vídeo à direita.
export default function Hero({ h }: { h: Historia }) {
  return (
    <section id="inicio" className="bg-[#0d1f2d] px-4 pb-8 pt-3 text-white lg:px-8 lg:pb-20">
      <div className="mx-auto max-w-[1180px]">
        <header className="flex items-center justify-between py-2 lg:py-4">
          <a href="#inicio" aria-label="Lumia" className="flex items-center gap-2">
            <Image src="/LOGO LUMIA/icon-teal.png" alt="" width={30} height={30} className="rounded-lg" />
            <span className="text-[20px] font-semibold lowercase tracking-[-0.02em]">lumia</span>
          </a>
          <a
            href={whatsDepoimento(h)}
            target="_blank"
            rel="noopener noreferrer"
            data-local={`lpm-${h.slug}-topo`}
            className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[13px] font-semibold ring-1 ring-white/15 transition-colors hover:bg-white/20 lg:px-5 lg:py-2.5 lg:text-[14px]"
          >
            <IconeWhats size={15} />
            WhatsApp
          </a>
        </header>

        {/* Uma grade só: no celular segue a ordem do código (título, vídeo,
            números, texto, botão); no computador o vídeo vai para a coluna da
            direita e as linhas 1 e 7 (1fr) centralizam o texto na altura. */}
        <div className="lg:mt-10 lg:grid lg:grid-cols-[1fr_400px] lg:grid-rows-[1fr_auto_auto_auto_auto_auto_1fr] lg:gap-x-16">
          <p className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#7FE0BF] lg:col-start-1 lg:row-start-2 lg:mt-0 lg:text-[13px]">{h.hero.chapeu}</p>
          <h1 className="mt-2 text-[27px] font-semibold leading-[1.1] tracking-[-0.035em] lg:col-start-1 lg:row-start-3 lg:mt-4 lg:text-[54px] lg:leading-[1.03] lg:tracking-[-0.045em]">
            {h.hero.titulo} <span className="text-[#7FE0BF]">{h.hero.destaque}</span>
          </h1>

          <div className="relative mt-5 lg:col-start-2 lg:row-span-7 lg:row-start-1 lg:mt-0">
            <VideoDepoimento src={h.video} poster={h.poster} nome={h.nome} legendado={h.legendado} formato="retrato" local={`lpm-${h.slug}`} />
            <p className="mt-2 text-center text-[12px] text-white/50 lg:mt-3 lg:text-[13px]">
              {h.nome} · {h.papel}
            </p>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-2 lg:col-start-1 lg:row-start-6 lg:mt-8 lg:max-w-[520px] lg:gap-3">
            {h.hero.selos.map((x) => (
              <div key={x.valor} className="rounded-2xl bg-white/[0.06] px-3.5 py-3 ring-1 ring-white/10 lg:px-5 lg:py-4">
                <dt className="text-[20px] font-semibold leading-none tracking-[-0.03em] text-[#7FE0BF] lg:text-[26px]">{x.valor}</dt>
                <dd className="mt-1 text-[12px] leading-[1.3] text-white/65 lg:text-[13px]">{x.texto.replace("\n", " ")}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 text-[16px] leading-[1.55] text-white/75 lg:col-start-1 lg:row-start-4 lg:mt-6 lg:max-w-[560px] lg:text-[18px]">{h.hero.texto}</p>

          <div className="lg:col-start-1 lg:row-start-5 lg:mt-8 lg:flex lg:items-center lg:gap-5">
            <a
              href={whatsDepoimento(h)}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-cta"
              data-local={`lpm-${h.slug}-hero`}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#4CB794] px-6 py-4 text-[16px] font-semibold text-white shadow-[0_14px_40px_-12px_rgba(76,183,148,0.7)] transition-transform hover:-translate-y-0.5 active:scale-[0.98] lg:mt-0 lg:w-auto lg:px-8"
            >
              <IconeWhats />
              Quero isso na minha clínica
            </a>
            <p className="mt-3 text-center text-[12.5px] text-white/55 lg:mt-0 lg:text-left lg:text-[13px]">{OFERTA.resumo}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
