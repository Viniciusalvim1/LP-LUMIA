import type { Metadata } from "next";
import { Card, CardGrid, PageHero, PageShell } from "@/components/site/ui";
import { calculadoras } from "@/content/conteudo/calculadoras";
import { temaPorId } from "@/content/conteudo/temas";

export const metadata: Metadata = {
  title: "Calculadoras gratuitas para clínicas de estética",
  description: "Preço de procedimento, ponto de equilíbrio, custo das faltas, CAC e comissão. Grátis e sem cadastro.",
  alternates: { canonical: "/calculadoras" },
};

export default function CalculadorasPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Calculadoras gratuitas" }]}
        title="Calculadoras gratuitas"
        lead="Preencha com os números da sua clínica. As premissas ficam à mostra e nada é enviado para lugar nenhum."
      />
      <CardGrid>
        {calculadoras.map((c) => (
          <Card key={c.slug} href={`/calculadoras/${c.slug}`} title={c.nome} text={c.resumo} meta={temaPorId(c.tema)!.nome} />
        ))}
      </CardGrid>
    </PageShell>
  );
}
