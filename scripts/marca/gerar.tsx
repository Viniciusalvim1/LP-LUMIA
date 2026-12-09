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

function compartilhamento() {
  const W = 1200, H = 630;
  return h(
    "div",
    {
      style: {
        width: W, height: H, display: "flex", flexDirection: "column", justifyContent: "space-between",
        background: NAVY, color: "#fff", fontFamily: "Montserrat", padding: "64px 72px", position: "relative",
      },
    },
    // lua grande, cortada pela borda direita
    h("img", {
      src: uri(lua("#4CB794", "transparent").replace('<rect width="100" height="100" fill="transparent"/>', "")),
      width: 560, height: 560,
      style: { position: "absolute", right: -90, top: 70, opacity: 0.22 },
    }),
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 18 } },
      h("img", { src: uri(lua("#fff", TEAL)), width: 64, height: 64, style: { borderRadius: 18 } }),
      h("div", { style: { fontSize: 44, fontWeight: 600, letterSpacing: -1.5 } }, "lumia"),
    ),
    h(
      "div",
      { style: { display: "flex", flexDirection: "column" } },
      h(
        "div",
        { style: { fontSize: 76, fontWeight: 600, lineHeight: 1.04, letterSpacing: -3.5, maxWidth: 860 } },
        "O sistema de gestão para clínicas de estética",
      ),
      h(
        "div",
        { style: { fontSize: 29, fontWeight: 500, color: "rgba(255,255,255,0.72)", marginTop: 26, maxWidth: 1000, lineHeight: 1.35 } },
        "Agenda, vendas, financeiro e WhatsApp com IA no mesmo lugar.",
      ),
    ),
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontWeight: 500 } },
      h("div", { style: { display: "flex", background: "#4CB794", borderRadius: 999, padding: "12px 26px", fontWeight: 600 } }, "Teste grátis"),
      h("div", { style: { color: "rgba(255,255,255,0.7)", marginLeft: 8 } }, "lumiaclin.com.br"),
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
