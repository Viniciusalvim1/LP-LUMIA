import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogList from "@/components/BlogList";
import { Container, LinkPanel, PageHero, PageShell } from "@/components/site/ui";
import { calculadoras } from "@/content/conteudo/calculadoras";
import { glossario } from "@/content/conteudo/glossario";
import { guias } from "@/content/conteudo/guias";
import { modelos } from "@/content/conteudo/modelos";
import { temas, temaDoPost, temaPorId } from "@/content/conteudo/temas";
import { getPosts } from "@/lib/blog";

export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return temas.map((t) => ({ tema: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ tema: string }> }): Promise<Metadata> {
  const tema = temaPorId((await params).tema);
  if (!tema) return {};
  return {
    title: `${tema.nome} em clínicas de estética`,
    description: tema.resumo,
    alternates: { canonical: `/conteudo/${tema.id}` },
  };
}

export default async function TemaPage({ params }: { params: Promise<{ tema: string }> }) {
  const tema = temaPorId((await params).tema);
  if (!tema) notFound();
  const posts = (await getPosts()).filter((p) => temaDoPost(p) === tema.id);

  const paineis = [
    { title: "Guias completos", links: guias.filter((g) => g.tema === tema.id).map((g) => ({ href: `/guias/${g.slug}`, label: g.titulo })) },
    { title: "Termos do glossário", links: glossario.filter((t) => t.tema === tema.id).map((t) => ({ href: `/glossario/${t.slug}`, label: t.termo })) },
    {
      title: "Calculadoras e modelos",
      links: [
        ...calculadoras.filter((c) => c.tema === tema.id).map((c) => ({ href: `/calculadoras/${c.slug}`, label: c.nome })),
        ...modelos.filter((m) => m.tema === tema.id).map((m) => ({ href: `/modelos/${m.slug}`, label: m.nome })),
      ],
    },
  ].filter((p) => p.links.length > 0);

  return (
    <PageShell>
      <PageHero crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: tema.nome }]} title={tema.nome} lead={tema.resumo} />
      <div className="mx-auto grid max-w-[1400px] items-start gap-3 px-3 sm:px-6 lg:grid-cols-3">
        {paineis.map((p) => <LinkPanel key={p.title} {...p} />)}
      </div>
      {posts.length > 0 && (
        <Container className="mt-16">
          <h2 className="mb-8 text-[clamp(28px,3.4vw,44px)] font-semibold tracking-[-0.04em] text-[#183A51]">Artigos</h2>
          <BlogList posts={posts} hideFilter />
        </Container>
      )}
    </PageShell>
  );
}
