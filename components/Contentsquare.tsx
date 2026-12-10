import Script from "next/script";

/**
 * Contentsquare (o antigo Hotjar): mapas de calor e gravações de sessão para
 * ver onde o visitante clica, até onde rola e onde desiste.
 *
 * O Contentsquare mascara automaticamente o que é digitado, e-mails e números
 * de cartão, então nome e telefone dos leads não aparecem nas gravações.
 * O ID da tag é público (vai no HTML de qualquer jeito), como o do GTM.
 */
const TAG_ID = "aa6e56724a909";

export default function Contentsquare() {
  return (
    <Script
      id="contentsquare"
      src={`https://t.contentsquare.net/uxa/${TAG_ID}.js`}
      strategy="afterInteractive"
    />
  );
}
