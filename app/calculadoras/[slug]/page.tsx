import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Calculadora from "@/components/conteudo/Calculadora";
import { Container, LinkPanel, PageHero, PageShell } from "@/components/site/ui";
import { calculadoraPorSlug, calculadoras } from "@/content/conteudo/calculadoras";

export const dynamicParams = false;

export function generateStaticParams() {
  return calculadoras.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = calculadoraPorSlug((await params).slug);
  if (!c) return {};
  return {
    title: `Calculadora: ${c.nome}`,
    description: c.resumo,
    alternates: { canonical: `/calculadoras/${c.slug}` },
  };
}

export default async function CalculadoraPage({ params }: { params: Promise<{ slug: string }> }) {
  const calc = calculadoraPorSlug((await params).slug);
  if (!calc) notFound();

  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Calculadoras", href: "/calculadoras" }, { label: calc.nome }]}
        title={calc.nome}
        lead={calc.resumo}
      />
      <Container>
        <Calculadora slug={calc.slug} />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_440px]">
          <div>
            <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#183A51]">Como a conta é feita</h2>
            <ul className="mt-4 space-y-2 text-[16px] leading-[1.7] text-[#183A51]/70">
              {calc.premissas.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <LinkPanel
            title="Outras calculadoras"
            links={calculadoras.filter((c) => c.slug !== calc.slug).map((c) => ({ href: `/calculadoras/${c.slug}`, label: c.nome }))}
          />
        </div>
      </Container>
    </PageShell>
  );
}
