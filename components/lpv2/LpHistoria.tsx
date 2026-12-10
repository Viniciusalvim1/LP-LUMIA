import Navbar from "@/components/Navbar";
import Depoimentos from "@/components/nova/Depoimentos";
import FaqChat from "@/components/nova/FaqChat";
import NovaFooter from "@/components/nova/NovaFooter";
import CtaFixo from "@/components/anuncio/CtaFixo";
import { whatsDepoimento } from "@/components/lpv/whats";
import { depoentes } from "@/content/lp-depoimentos";
import HeroHistoria from "./HeroHistoria";
import Reconhece from "./Reconhece";
import AConta from "./AConta";
import AntesAgora from "./AntesAgora";
import UmDia from "./UmDia";
import Conselho from "./Conselho";
import type { Historia } from "./historias";

// Links só para dentro da página: no tráfego pago, cada link para fora é uma
// rota de fuga num clique que já foi pago.
const LINKS = [
  { label: "A história", href: "#virada" },
  { label: "O sistema", href: "#sistema" },
  { label: "Começar", href: "#falar" },
];

// A página inteira é a história de quem dá o depoimento: o "antes" vira
// espelho (Reconhece), o número vira o tamanho do problema (AConta), a fala
// vira prova (AntesAgora), o sistema vira o dia dela (UmDia) e o conselho
// final vira a chamada com a oferta (Conselho).
export default function LpHistoria({ h }: { h: Historia }) {
  const outros = depoentes
    .filter((o) => o.slug !== h.slug)
    .map((o) => ({ nome: o.nome, papel: o.papel, frase: o.fraseCard, src: o.video, poster: o.poster }));

  return (
    <div className="bg-white">
      <Navbar links={LINKS} logoHref="#inicio" expandAtTop />
      <main>
        <div data-navbar-theme="dark"><HeroHistoria h={h} /></div>
        <div data-navbar-theme="light">
          <Reconhece h={h} />
        </div>
        {h.conta && <div data-navbar-theme="dark"><AConta c={h.conta} /></div>}
        <div data-navbar-theme="light">
          <AntesAgora h={h} />
          <UmDia texto={h.umDiaTexto} />
        </div>
        <div data-navbar-theme="dark"><Conselho h={h} /></div>
        <div data-navbar-theme="light" className="pt-24 sm:pt-32">
          <Depoimentos
            stories={outros}
            titulo={<>Não é só {h.artigo} {h.nomeCurto}</>}
            texto="Outras clínicas contando, com as próprias palavras, como ficou a rotina depois da Lumia. Toque para ouvir."
          />
          <FaqChat />
        </div>
      </main>
      <div data-navbar-theme="dark"><NovaFooter /></div>
      <CtaFixo href={whatsDepoimento(h)} local={`lp-${h.slug}-fixo`} />
    </div>
  );
}
