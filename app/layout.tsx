import type { Metadata } from "next";
import { Montserrat, Questrial } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import OpenAIPixel from "@/components/OpenAIPixel";
import RefAfiliado from "@/components/RefAfiliado";
import RastreioSite from "@/components/RastreioSite";
import Contentsquare from "@/components/Contentsquare";
import { GoogleTagManager } from "@next/third-parties/google";

const GTM_ID = "GTM-KX3X5W3S";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const questrial = Questrial({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-questrial",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Lumia — O melhor sistema de gestão para clínicas de estética",
    template: "%s | Lumia",
  },
  description: site.description,
  applicationName: "Lumia",
  keywords: [
    "sistema de gestão para clínicas de estética",
    "software para clínica de estética",
    "CRM para clínica de estética",
    "sistema para depilação a laser",
    "software para clínica de emagrecimento",
    "gestão de clínica de estética",
    "agenda para clínica de estética",
    "prontuário eletrônico estética",
    "Lumia CRM",
  ],
  authors: [{ name: "Lumia" }],
  creator: "Lumia",
  publisher: "Lumia",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Lumia — O melhor sistema de gestão para clínicas de estética",
    description:
      "Agenda, vendas, financeiro, atendimento, marketing e IA em um só lugar. Reduza faltas em 40% e recupere 3h por dia. Setup em 2 horas, sem fidelidade.",
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: "Lumia",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Lumia: o sistema de gestão para clínicas de estética" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumia — Sistema de gestão para clínicas de estética",
    description:
      "O CRM all-in-one para clínicas de estética, laser e emagrecimento. Agenda, vendas, financeiro, marketing e IA em um só lugar.",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${questrial.variable}`}>
      <OpenAIPixel />
      <GoogleTagManager gtmId={GTM_ID} />
      <body className="min-h-full flex flex-col">
        <JsonLd />
        <RefAfiliado />
        <RastreioSite />
        <Contentsquare />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
