// Gera os ícones do site e a imagem de compartilhamento de link.
// Uso: npx tsx scripts/marca/gerar.tsx
//
// Ícone: quadrado cheio (sem cantos transparentes), para o Google e o
// celular recortarem em círculo ou cantos arredondados sem sobrar borda.
import { ImageResponse } from "next/og";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import React from "react";

const h = React.createElement;
const raiz = join(__dirname, "..", "..");
const TEAL = "#048489";
const NAVY = "#183A51";

const uri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

async function png(el: React.ReactElement, w: number, ht: number, fonts = false) {
  const res = new ImageResponse(el, {
    width: w,
    height: ht,
    fonts: fonts
      ? [
          { name: "Montserrat", data: readFileSync(join(__dirname, "Montserrat-SemiBold.ttf")), weight: 600 },
          { name: "Montserrat", data: readFileSync(join(__dirname, "Montserrat-Medium.ttf")), weight: 500 },
        ]
      : undefined,
  });
  return Buffer.from(await res.arrayBuffer());
}

// Ícone: o ícone oficial (LOGO LUMIA/7.png) ampliado sobre o mesmo verde.
// Os cantos arredondados dele caem fora do quadro, então o quadrado fica cheio.
const iconeOficial = () =>
  `data:image/png;base64,${readFileSync(join(raiz, "public/LOGO LUMIA/7.png")).toString("base64")}`;
function icone(tam: number) {
  const z = Math.round(tam * 1.32);
  return h(
    "div",
    { style: { width: tam, height: tam, display: "flex", background: TEAL, position: "relative", overflow: "hidden" } },
    h("img", { src: iconeOficial(), width: z, height: z, style: { position: "absolute", left: (tam - z) / 2, top: (tam - z) / 2 } }),
  );
}

// Logo oficial branco (LOGO LUMIA/15.png), recortado na área desenhada (17,163 → 478,325).
function logoBranco(largura: number) {
  const k = largura / 461;
  return h(
    "div",
    { style: { width: largura, height: Math.round(162 * k), display: "flex", position: "relative", overflow: "hidden" } },
    h("img", {
      src: `data:image/png;base64,${readFileSync(join(raiz, "public/LOGO LUMIA/15.png")).toString("base64")}`,
      width: Math.round(500 * k), height: Math.round(500 * k),
      style: { position: "absolute", left: -Math.round(17 * k), top: -Math.round(163 * k) },
    }),
  );
}

// favicon.ico com PNGs dentro (formato aceito por todos os navegadores atuais)
function ico(imagens: { tam: number; dados: Buffer }[]) {
  const cab = Buffer.alloc(6 + 16 * imagens.length);
  cab.writeUInt16LE(0, 0);
  cab.writeUInt16LE(1, 2);
  cab.writeUInt16LE(imagens.length, 4);
  let off = cab.length;
  imagens.forEach((im, i) => {
    const o = 6 + 16 * i;
    cab.writeUInt8(im.tam >= 256 ? 0 : im.tam, o);
    cab.writeUInt8(im.tam >= 256 ? 0 : im.tam, o + 1);
    cab.writeUInt16LE(1, o + 4);
    cab.writeUInt16LE(32, o + 6);
    cab.writeUInt32LE(im.dados.length, o + 8);
    cab.writeUInt32LE(off, o + 12);
    off += im.dados.length;
  });
  return Buffer.concat([cab, ...imagens.map((i) => i.dados)]);
}

// Imagem de link: o hero da home dentro de uma moldura branca, como no site.
function compartilhamento() {
  const W = 1200, H = 630, borda = 18, raio = 30;
  const iw = W - 2 * borda, ih = H - 2 * borda;
  const foto = `data:image/jpeg;base64,${readFileSync(join(raiz, "public/videos/hero-noite-v3-poster.jpg")).toString("base64")}`;
  const camada = { position: "absolute" as const, left: 0, top: 0, width: iw, height: ih, borderRadius: raio };
  return h(
    "div",
    { style: { width: W, height: H, display: "flex", background: "#fff", padding: borda, fontFamily: "Montserrat" } },
    h(
      "div",
      { style: { width: iw, height: ih, display: "flex", flexDirection: "column", alignItems: "center", position: "relative", borderRadius: raio, color: "#fff" } },
      // o raio vai em cada camada: o recorte do pai não vale para filhos absolutos
      h("img", { src: foto, width: iw, height: ih, style: { ...camada, objectFit: "cover", objectPosition: "50% 30%" } }),
      h("div", {
        style: {
          ...camada,
          backgroundImage: "linear-gradient(180deg, rgba(13,31,45,0.6) 0%, rgba(13,31,45,0.3) 50%, rgba(13,31,45,0.55) 100%)",
        },
      }),
      h("div", { style: { position: "absolute", left: 42, top: 36, display: "flex" } }, logoBranco(190)),
      h(
        "div",
        { style: { display: "flex", flexDirection: "column", alignItems: "center", marginTop: 158 } },
        h("div", { style: { fontSize: 84, fontWeight: 600, letterSpacing: -3.5, lineHeight: 1.04, color: "#7FE0BF" } }, "Pode descansar."),
        h("div", { style: { fontSize: 84, fontWeight: 600, letterSpacing: -3.5, lineHeight: 1.04 } }, "A Lumia cuida da clínica."),
        h(
          "div",
          { style: { fontSize: 26, fontWeight: 500, color: "rgba(255,255,255,0.9)", marginTop: 24, textAlign: "center", maxWidth: 900, lineHeight: 1.4 } },
          "IA que atende no WhatsApp, agenda que confirma sozinha e cobrança com baixa automática, 24 horas por dia.",
        ),
      ),
    ),
  );
}

async function main() {
  const app = join(raiz, "app");
  writeFileSync(join(app, "icon.png"), await png(icone(512), 512, 512));
  writeFileSync(join(app, "apple-icon.png"), await png(icone(180), 180, 180));
  const tamanhos = [16, 32, 48];
  writeFileSync(
    join(app, "favicon.ico"),
    ico(await Promise.all(tamanhos.map(async (t) => ({ tam: t, dados: await png(icone(t), t, t) })))),
  );
  const og = await png(compartilhamento(), 1200, 630, true);
  writeFileSync(join(app, "opengraph-image.png"), og);
  writeFileSync(join(app, "twitter-image.png"), og);
  console.log("ok");
}
main();
