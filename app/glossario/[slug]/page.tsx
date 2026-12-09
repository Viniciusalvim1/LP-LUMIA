import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, JsonScript, LinkPanel, PageHero, PageShell } from "@/components/site/ui";
import { calculadoraPorSlug } from "@/content/conteudo/calculadoras";
import { glossario, termoPorSlug } from "@/content/conteudo/glossario";
import { temaPorId } from "@/content/conteudo/temas";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return glossario.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = termoPorSlug((await params).slug);
  if (!t) return {};
  return {
    title: `${t.termo}: o que é`,
    description: t.definicao,
    alternates: { canonical: `/glossario/${t.slug}` },
  };
}

export default async function TermoPage({ params }: { params: Promise<{ slug: string }> }) {
  const termo = termoPorSlug((await params).slug);
  if (!termo) notFound();
  const calc = termo.calculadora ? calculadoraPorSlug(termo.calculadora) : undefined;
  const tema = temaPorId(termo.tema)!;
  const vizinhos = glossario.filter((t) => t.tema === termo.tema && t.slug !== termo.slug).slice(0, 6);

  return (
    <PageShell>
      <JsonScript
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTerm",
          name: termo.termo,
          description: termo.definicao,
          url: `${site.url}/glossario/${termo.slug}`,
          inDefinedTermSet: `${site.url}/glossario`,
        }}
      />
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Glossário", href: "/glossario" }, { label: termo.termo }]}
        title={termo.termo}
      />
      <Container className="grid items-start gap-10 lg:grid-cols-[1fr_400px]">
        <div className="max-w-[760px]">
          <p className="text-[20px] leading-[1.65] text-[#183A51] sm:text-[23px]">{termo.definicao}</p>
          <div className="mt-8 rounded-[28px] bg-[#F3F6F8] p-7">
            <h2 className="text-[14px] font-semibold text-[#2f8f6f]">Na prática</h2>
            <p className="mt-2 text-[17px] leading-[1.7] text-[#183A51]/80">{termo.exemplo}</p>
          </div>
        </div>
        <div className="space-y-3">
          {calc && <LinkPanel title="Faça a conta" links={[{ href: `/calculadoras/${calc.slug}`, label: calc.nome, text: calc.resumo }]} />}
          <LinkPanel title={tema.nome} links={vizinhos.map((t) => ({ href: `/glossario/${t.slug}`, label: t.termo }))} />
        </div>
      </Container>
    </PageShell>
  );
}
