import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, JsonScript, LinkPanel, PageHero, PageShell } from "@/components/site/ui";
import { guiaPorSlug, guias } from "@/content/conteudo/guias";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return guias.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guiaPorSlug((await params).slug);
  if (!g) return {};
  return { title: g.titulo, description: g.resumo, alternates: { canonical: `/guias/${g.slug}` } };
}

export default async function GuiaPage({ params }: { params: Promise<{ slug: string }> }) {
  const guia = guiaPorSlug((await params).slug);
  if (!guia) notFound();

  return (
    <PageShell>
      <JsonScript
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guia.titulo,
          description: guia.resumo,
          url: `${site.url}/guias/${guia.slug}`,
          inLanguage: "pt-BR",
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Guias completos", href: "/guias" }, { label: guia.titulo }]}
        title={guia.titulo}
        lead={guia.resumo}
      />
      <Container className="grid items-start gap-10 lg:grid-cols-[360px_1fr]">
        <div className="lg:sticky lg:top-[100px]">
          <LinkPanel title="Neste guia" links={guia.etapas.map((e, i) => ({ href: `#etapa-${i + 1}`, label: `${i + 1}. ${e.titulo}` }))} />
        </div>
        <div className="max-w-[760px] space-y-14">
          {guia.etapas.map((e, i) => (
            <section key={e.titulo} id={`etapa-${i + 1}`} className="scroll-mt-28">
              <p className="text-[14px] font-semibold text-[#2f8f6f]">Etapa {i + 1}</p>
              <h2 className="mt-2 text-[clamp(26px,3vw,36px)] font-semibold leading-[1.12] tracking-[-0.035em] text-[#183A51]">{e.titulo}</h2>
              {e.paragrafos.map((p) => (
                <p key={p} className="mt-4 text-[17px] leading-[1.8] text-[#183A51]/75">{p}</p>
              ))}
              {e.links && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {e.links.map((l) => (
                    <a key={l.href} href={l.href} className="rounded-full bg-[#F3F6F8] px-4 py-2.5 text-[14px] font-semibold text-[#183A51] hover:bg-[#E9F3F0]">
                      {l.label} →
                    </a>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </Container>
    </PageShell>
  );
}
