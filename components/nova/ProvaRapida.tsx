import Image from "next/image";

// Seção 2: faixa de logos correndo. Os selos de parceria (Meta e Netcred)
// ficam na aba branca do hero, logo acima.
const LOGOS = [
  { src: "/images/logos/MedBe Logo.png", alt: "MEDbe", w: 130 },
  { src: "/images/logos/Logo Golaser.jpg", alt: "Go Laser Depilação", w: 150 },
  { src: "/images/logos/La Cutanée.png", alt: "La Cutanée Dermatológico", w: 170 },
  { src: "/images/logos/Cliente Logo - Liso Laser.png", alt: "Lisò Laser", w: 110 },
  { src: "/images/logos/Cliente Logo - Clinescultural.png", alt: "Clinescultural", w: 150 },
];

export default function ProvaRapida() {

  const track = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS]; // 4 cópias: anda -50% (2 cópias) e recomeça sem emenda, mesmo em tela larga
  return (
    <section aria-labelledby="prova-titulo" className="px-3 pt-16 sm:px-4 sm:pt-20" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px]">
        <p id="prova-titulo" className="mb-8 text-center text-[15px] text-[#183A51]/65 sm:text-[16px]">
          <strong className="font-semibold text-[#183A51]">+100 clínicas</strong> de estética, laser e emagrecimento já
          organizaram a operação com a Lumia
        </p>

        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="flex w-max animate-[nova-marquee_28s_linear_infinite] items-center motion-reduce:animate-none">
            {track.map((l, i) => (
              <li key={i} aria-hidden={i >= LOGOS.length} className="shrink-0 pr-16 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0">
                <Image src={l.src} alt={i >= LOGOS.length ? "" : l.alt} width={l.w} height={44} className="h-11 w-auto object-contain" />
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
