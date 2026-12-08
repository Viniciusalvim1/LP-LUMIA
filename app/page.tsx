import Navbar from "@/components/Navbar";
import NovaHero from "@/components/nova/NovaHero";
import ProvaRapida from "@/components/nova/ProvaRapida";
import Jornada from "@/components/nova/Jornada";
import Modulos from "@/components/nova/Modulos";
import Comparativo from "@/components/nova/Comparativo";
import Checkout from "@/components/nova/Checkout";
import Origem from "@/components/nova/Origem";
import Depoimentos from "@/components/nova/Depoimentos";
import Implantacao from "@/components/nova/Implantacao";
import Preco from "@/components/nova/Preco";
import FaqChat from "@/components/nova/FaqChat";
import NovaFooter from "@/components/nova/NovaFooter";

// A navbar (vidro) lê data-navbar-theme da seção embaixo dela para
// alternar entre a versão clara e a escura.
export default function Home() {
  return (
    <div className="bg-white">
      <Navbar expandAtTop />
      <main>
        <div data-navbar-theme="dark"><NovaHero /></div>
        <div data-navbar-theme="light">
          <ProvaRapida />
          <Jornada />
          <Modulos />
          <Comparativo />
          <Checkout />
          <Origem />
          <Depoimentos />
          <Implantacao />
          <Preco />
          <FaqChat />
        </div>
      </main>
      <div data-navbar-theme="dark"><NovaFooter /></div>
    </div>
  );
}
