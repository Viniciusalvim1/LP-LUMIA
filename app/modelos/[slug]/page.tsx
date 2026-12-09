import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BaixarPlanilha, CopiarTexto } from "@/components/conteudo/AcoesModelo";
import { Container, LinkPanel, PageHero, PageShell } from "@/components/site/ui";
import { modeloPorSlug, modelos } from "@/content/conteudo/modelos";

export const dynamicParams = false;

export function generateStaticParams() {
  return modelos.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = modeloPorSlug((await params).slug);
  if (!m) return {};
  return { title: m.nome, description: m.resumo, alternates: { canonical: `/modelos/${m.slug}` } };
}

export default async function ModeloPage({ params }: { params: Promise<{ slug: string }> }) {
  const modelo = modeloPorSlug((await params).slug);
  if (!modelo) notFound();

  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Modelos e planilhas", href: "/modelos" }, { label: modelo.nome }]}
        title={modelo.nome}
        lead={modelo.resumo}
      >
        {modelo.arquivo && <BaixarPlanilha href={modelo.arquivo} slug={modelo.slug} />}
      </PageHero>
      <Container className="grid items-start gap-10 lg:grid-cols-[1fr_400px]">
        <div className="max-w-[760px]">
          {modelo.blocos && (
            <div className="mb-10 space-y-3">
              {modelo.blocos.map((b) => (
                <div key={b.titulo} className="rounded-[28px] bg-[#F3F6F8] p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-[18px] font-semibold text-[#183A51]">{b.titulo}</h2>
                    <CopiarTexto texto={b.texto} />
                  </div>
                  <p className="mt-3 whitespace-pre-line text-[16px] leading-[1.75] text-[#183A51]/80">{b.texto}</p>
                </div>
              ))}
            </div>
          )}
          <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#183A51]">Como usar</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-[17px] leading-[1.7] text-[#183A51]/75">
            {modelo.comoUsar.map((p) => <li key={p}>{p}</li>)}
          </ol>
        </div>
        <LinkPanel
          title="Outros modelos"
          links={modelos.filter((m) => m.slug !== modelo.slug).map((m) => ({ href: `/modelos/${m.slug}`, label: m.nome }))}
        />
      </Container>
    </PageShell>
  );
}
