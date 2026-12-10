import { SIGNUP_URL } from "@/components/nova/links";
import VideoDepoimento from "@/components/lpv/VideoDepoimento";
import { IconeWhats } from "@/components/lpv/HeroDepoimento";
import { whatsDepoimento } from "@/components/lpv/whats";
import { OFERTA, type Historia } from "./historias";

// Topo: a promessa contada pela virada de quem dá o depoimento. Quem chega do
// anúncio reconhece o rosto à direita e lê, à esquerda, que o que mudou para
// essa pessoa pode mudar para a clínica dela.
export default function HeroHistoria({ h }: { h: Historia }) {
  return (
    <section id="inicio" className="px-3 pt-3 sm:px-4" style={{ fontFamily: "var(--font-display)" }}>
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[#0d1f2d] px-5 pb-14 pt-28 sm:rounded-[36px] sm:px-10 sm:pb-20 sm:pt-32 lg:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_82%_45%,rgba(76,183,148,0.22),transparent_70%),radial-gradient(ellipse_60%_40%_at_0%_0%,rgba(127,224,191,0.07),transparent_70%)]" />

        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1fr_380px] lg:gap-20">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#7FE0BF] sm:text-[14px]">{h.hero.chapeu}</p>

            <h1 className="mt-5 text-[clamp(36px,4.4vw,64px)] font-semibold leading-[1.02] tracking-[-0.045em] text-white">
              {h.hero.titulo}{" "}
              <span className="text-[#7FE0BF]">{h.hero.destaque}</span>
            </h1>

            <p className="mt-6 max-w-[580px] text-[17px] leading-[1.6] text-white/75 sm:text-[19px]">
              {h.hero.texto}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsDepoimento(h)}
                target="_blank"
                rel="noopener noreferrer"
                data-local="lpv2-hero"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#4CB794] px-7 py-4 text-[16px] font-semibold text-white shadow-[0_14px_40px_-12px_rgba(76,183,148,0.7)] transition-transform hover:-translate-y-0.5"
              >
                <IconeWhats />
                Quero isso na minha clínica
              </a>
              <a
                href={SIGNUP_URL}
                data-local="lpv2-hero"
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-7 py-4 text-[16px] font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
              >
                Testar 7 dias grátis
              </a>
            </div>
            <p className="mt-4 text-[13px] text-white/55">{OFERTA.resumo} · sem fidelidade</p>
          </div>

          <div className="relative mx-auto w-full max-w-[340px]">
            <VideoDepoimento src={h.video} poster={h.poster} nome={h.nome} legendado={h.legendado} />

            {/* números do vídeo, presos na borda do celular */}
            {h.hero.selos.map((x, i) => (
              <div
                key={x.valor}
                className={`absolute hidden rounded-2xl px-4 py-3 sm:block ${
                  i === 0
                    ? "-left-4 top-[14%] bg-white shadow-[0_20px_40px_-16px_rgba(0,0,0,0.5)] sm:-left-16"
                    : "-right-4 top-[46%] bg-[#183A51] shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)] ring-1 ring-white/10 sm:-right-14"
                }`}
              >
                <p className={`text-[24px] font-semibold leading-none tracking-[-0.03em] ${i === 0 ? "text-[#183A51]" : "text-[#7FE0BF]"}`}>{x.valor}</p>
                <p className={`mt-1 whitespace-pre-line text-[12px] leading-[1.3] ${i === 0 ? "text-[#183A51]/60" : "text-white/70"}`}>{x.texto}</p>
              </div>
            ))}

            <p className="mt-4 text-center text-[12px] leading-[1.5] text-white/45">
              {h.nome} · {h.papel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
