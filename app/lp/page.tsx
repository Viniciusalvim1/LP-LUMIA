import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import NovaHero from "@/components/nova/NovaHero";
import ProvaRapida from "@/components/nova/ProvaRapida";
import Implantacao from "@/components/nova/Implantacao";
import Depoimentos from "@/components/nova/Depoimentos";
import Modulos from "@/components/nova/Modulos";
import Preco from "@/components/nova/Preco";
import FaqChat from "@/components/nova/FaqChat";
import NovaFooter from "@/components/nova/NovaFooter";
import DiaSemSistema from "@/components/anuncio/DiaSemSistema";
import PesoInterno from "@/components/anuncio/PesoInterno";
import Guia from "@/components/anuncio/Guia";
import UmDia from "@/components/anuncio/UmDia";
import EmJogo from "@/components/anuncio/EmJogo";
import CtaFixo from "@/components/anuncio/CtaFixo";

// Prévia da LP de tráfego do Meta (StoryBrand). A LP atual dos anúncios
// (/sistema-para-clinica-de-estetica) continua no ar até esta ser aprovada.
export const metadata: Metadata = {
  title: "Clínica cheia, sem viver no WhatsApp",
  description:
    "Agenda que confirma sozinha, pacotes com sessões controladas e financeiro que fecha no fim do dia. Sistema feito para clínicas de estética.",
  robots: { index: false, follow: false },
};

// Links só para dentro da página: no tráfego pago, cada link para fora é uma
// rota de fuga num clique que já foi pago.
const LINKS = [
  { label: "Como funciona", href: "#com-a-lumia" },
  { label: "Quem somos", href: "#quem-somos" },
  { label: "Planos", href: "#precos" },
];

// Ordem da história: desejo (hero) → problema externo → problema interno →
// guia → plano → sucesso → prova → detalhes → oferta → dúvidas → o que está em jogo.
export default function LpAnuncio() {
  return (
    <div className="bg-white">
      <Navbar links={LINKS} logoHref="#inicio" expandAtTop />
      <main>
        <div data-navbar-theme="dark"><NovaHero anuncio /></div>
        <div data-navbar-theme="light">
          <ProvaRapida />
          <DiaSemSistema />
          <PesoInterno />
          <Guia />
          <Implantacao />
          <UmDia />
          <Depoimentos />
          <Modulos />
          <Preco />
          <FaqChat />
          <EmJogo />
        </div>
      </main>
      <div data-navbar-theme="dark"><NovaFooter /></div>
      <CtaFixo />
    </div>
  );
}
