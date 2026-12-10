import { whatsDepoimento } from "@/components/lpv/whats";
import type { Historia } from "@/components/lpv2/historias";
import Hero from "./Hero";
import Reconhece from "./Reconhece";
import Virada from "./Virada";
import Sistema from "./Sistema";
import Fecho from "./Fecho";
import Final from "./Final";
import BarraFixa from "./BarraFixa";

// LP de anúncio pensada para o celular: quase todo o tráfego vem do feed do
// Instagram. Desenhada primeiro para o celular (uma coluna, barra do
// WhatsApp fixa); a partir de lg (1024px) cada seção abre em colunas.
// Nada de link para fora e o WhatsApp sempre a um toque.
export default function LpMobile({ h }: { h: Historia }) {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "var(--font-display)" }}>
      <div className="overflow-hidden">
        <main>
          <Hero h={h} />
          <Reconhece h={h} />
          <Virada h={h} />
          <Sistema texto={h.umDiaTexto} />
          <Fecho h={h} />
          <Final h={h} />
        </main>
      </div>
      <BarraFixa href={whatsDepoimento(h)} local={`lpm-${h.slug}-fixo`} />
    </div>
  );
}
