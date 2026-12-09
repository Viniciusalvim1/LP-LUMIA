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

// Lua da marca: círculo recortado por outro deslocado para cima e à direita,
// mais o ponto. Coordenadas num quadro 100×100.
function lua(cor: string, fundo: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <defs><mask id="m"><rect width="100" height="100" fill="#fff"/><circle cx="61" cy="38" r="25" fill="#000"/></mask></defs>
  <rect width="100" height="100" fill="${fundo}"/>
  <circle cx="44" cy="56" r="32" fill="${cor}" mask="url(#m)"/>
  <circle cx="76" cy="24" r="7.5" fill="${cor}"/>
</svg>`;
}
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

// Ícone: a lua ocupa ~62% do quadro, folga para o recorte circular.
function icone(tam: number) {
  const m = Math.round(tam * 0.15);
  return h(
    "div",
    { style: { width: tam, height: tam, display: "flex", background: TEAL } },
    h("img", { src: uri(lua("#fff", TEAL)), width: tam - 2 * m, height: tam - 2 * m, style: { margin: m } }),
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
  const W = 1200, H = 630, borda = 16;
  const foto = `data:image/jpeg;base64,${readFileSync(join(raiz, "public/videos/hero-noite-v3-poster.jpg")).toString("base64")}`;
  return h(
    "div",
    { style: { width: W, height: H, display: "flex", background: "#fff", padding: borda, fontFamily: "Montserrat" } },
    h(
      "div",
      {
        style: {
          flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative",
          borderRadius: 32, overflow: "hidden", color: "#fff", background: NAVY,
        },
      },
      h("img", {
        src: foto, width: W - 2 * borda, height: H - 2 * borda,
        style: { position: "absolute", left: 0, top: 0, objectFit: "cover", objectPosition: "50% 30%" },
      }),
      // escurece para o texto ler bem, como o hero
      h("div", {
        style: {
          position: "absolute", left: 0, top: 0, width: "100%", height: "100%",
          backgroundImage: "linear-gradient(180deg, rgba(13,31,45,0.55) 0%, rgba(13,31,45,0.35) 45%, rgba(13,31,45,0.7) 100%)",
        },
      }),
      h(
        "div",
        { style: { position: "absolute", left: 44, top: 38, display: "flex", alignItems: "center", gap: 14 } },
        h("img", { src: uri(lua("#fff", TEAL)), width: 50, height: 50, style: { borderRadius: 14 } }),
        h("div", { style: { fontSize: 34, fontWeight: 600, letterSpacing: -1 } }, "lumia"),
      ),
      h(
        "div",
        { style: { display: "flex", flexDirection: "column", alignItems: "center", marginTop: 150 } },
        h("div", { style: { fontSize: 92, fontWeight: 600, letterSpacing: -4, lineHeight: 1.02, color: "#7FE0BF" } }, "Menos faltas"),
        h("div", { style: { fontSize: 92, fontWeight: 600, letterSpacing: -4, lineHeight: 1.02 } }, "na sua clínica"),
        h(
          "div",
          { style: { fontSize: 27, fontWeight: 500, color: "rgba(255,255,255,0.88)", marginTop: 26, textAlign: "center", maxWidth: 860, lineHeight: 1.4 } },
          "Agenda, vendas, financeiro e WhatsApp com IA num sistema só, feito para clínicas de estética.",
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
