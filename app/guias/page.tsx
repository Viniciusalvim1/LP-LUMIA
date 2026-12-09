import type { Metadata } from "next";
import { Card, CardGrid, PageHero, PageShell } from "@/components/site/ui";
import { guias } from "@/content/conteudo/guias";

export const metadata: Metadata = {
  title: "Guias completos de gestão para clínicas de estética",
  description: "Guias em etapas sobre faltas, financeiro e vendas em clínicas de estética.",
  alternates: { canonical: "/guias" },
};

export default function GuiasPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Guias completos" }]}
        title="Guias completos"
        lead="Cada guia cobre um assunto do começo ao fim, em etapas, com as contas e os modelos para aplicar."
      />
      <CardGrid>
        {guias.map((g) => (
          <Card key={g.slug} href={`/guias/${g.slug}`} title={g.titulo} text={g.resumo} meta={`${g.etapas.length} etapas · ${g.minutos} min`} />
        ))}
      </CardGrid>
    </PageShell>
  );
}
