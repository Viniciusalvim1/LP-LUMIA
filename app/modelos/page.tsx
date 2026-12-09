import type { Metadata } from "next";
import { Card, CardGrid, PageHero, PageShell } from "@/components/site/ui";
import { modelos } from "@/content/conteudo/modelos";

export const metadata: Metadata = {
  title: "Modelos e planilhas para clínicas de estética",
  description: "Planilhas de fluxo de caixa, preço, pacotes e comissões, mensagens de WhatsApp e checklists. Grátis.",
  alternates: { canonical: "/modelos" },
};

export default function ModelosPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Modelos e planilhas" }]}
        title="Modelos e planilhas"
        lead="Para baixar ou copiar e usar hoje. Grátis e sem cadastro."
      />
      <CardGrid>
        {modelos.map((m) => (
          <Card key={m.slug} href={`/modelos/${m.slug}`} title={m.nome} text={m.resumo} meta={m.tipo} />
        ))}
      </CardGrid>
    </PageShell>
  );
}
