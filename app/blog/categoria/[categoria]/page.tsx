import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, PageHero, PageShell } from "@/components/site/ui";
import BlogList from "@/components/BlogList";
import {
  getPostsByCategory,
  CATEGORY_SLUG,
  CATEGORY_DESCRIPTION,
  type BlogCategory,
} from "@/lib/blog";
import { site } from "@/lib/site";

export const revalidate = 300;

export function generateStaticParams() {
  return Object.keys(CATEGORY_SLUG).map((categoria) => ({ categoria }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const category = CATEGORY_SLUG[categoria];
  if (!category) return { title: { absolute: "Categoria não encontrada | Blog Lumia" } };

  const url = `${site.url}/blog/categoria/${categoria}`;
  return {
    title: { absolute: `${category} para clínicas de estética | Blog Lumia` },
    description: CATEGORY_DESCRIPTION[category],
    alternates: { canonical: url },
    openGraph: {
      title: `${category} para Clínicas de Estética — Blog Lumia`,
      description: CATEGORY_DESCRIPTION[category],
      type: "website",
      url,
      siteName: site.name,
      locale: "pt_BR",
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const category = CATEGORY_SLUG[categoria] as BlogCategory;
  if (!category) notFound();

  const posts = await getPostsByCategory(category);
  const categoryUrl = `${site.url}/blog/categoria/${categoria}`;

  // Schema: ItemList + BreadcrumbList
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${category} para Clínicas de Estética — Blog Lumia`,
    description: CATEGORY_DESCRIPTION[category],
    url: categoryUrl,
    numberOfItems: posts.length,
    itemListElement: posts.map((post, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}/blog/${post.slug}`,
      name: post.title,
    })),
  };

  const chips = [
    { href: "/blog", label: "Todos", ativo: false },
    ...(Object.entries(CATEGORY_SLUG) as [string, BlogCategory][]).map(([slug, cat]) => ({
      href: `/blog/categoria/${slug}`,
      label: cat,
      ativo: cat === category,
    })),
  ];

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Blog", href: "/blog" }, { label: category }]}
        title={`${category} para clínicas de estética`}
        lead={CATEGORY_DESCRIPTION[category]}
      >
        <nav aria-label="Categorias" className="mt-8 flex flex-wrap gap-2">
          {chips.map((c) => (
            <a
              key={c.href}
              href={c.href}
              aria-current={c.ativo ? "page" : undefined}
              className={`rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${
                c.ativo ? "bg-[#183A51] text-white" : "bg-[#F3F6F8] text-[#183A51] hover:bg-[#E9F3F0]"
              }`}
            >
              {c.label}
            </a>
          ))}
        </nav>
      </PageHero>
      <Container>
        <BlogList posts={posts} hideFilter />
      </Container>
    </PageShell>
  );
}
