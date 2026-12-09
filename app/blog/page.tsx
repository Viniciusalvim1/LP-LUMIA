import type { Metadata } from "next";
import { Container, PageHero, PageShell } from "@/components/site/ui";
import BlogList from "@/components/BlogList";
import { getPosts } from "@/lib/blog";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog Lumia — Conteúdo para sua clínica crescer",
  description:
    "Gestão, marketing, vendas e atendimento para clínicas de estética. Estratégias práticas para sua clínica crescer com organização.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Blog" }]}
        title="Blog Lumia"
        lead="Gestão, marketing, vendas e atendimento: estratégias práticas para clínicas de estética que querem evoluir."
      />
      <Container>
        <BlogList posts={posts} />
      </Container>
    </PageShell>
  );
}
