import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Crumbs, LinkPanel, PageShell } from "@/components/site/ui";
import BlogList from "@/components/BlogList";
import { getPostBySlug, getAllSlugs, getPosts, categoryColors, formatPostDate, CATEGORY_URL_SLUG } from "@/lib/blog";
import Image from "next/image";
import { site } from "@/lib/site";

function youtubeId(url: string): string | null {
  const m = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

// Extrai pares pergunta/resposta dos blocos <details>/<summary> do HTML
function extractFaqs(html: string): { q: string; a: string }[] {
  const faqs: { q: string; a: string }[] = [];
  const detailsRe = /<details[^>]*>([\s\S]*?)<\/details>/gi;
  let match;
  while ((match = detailsRe.exec(html)) !== null) {
    const inner = match[1];
    const summaryMatch = inner.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i);
    const answerMatch = inner.match(/<\/summary>([\s\S]*?)$/i);
    if (!summaryMatch || !answerMatch) continue;
    const q = summaryMatch[1].replace(/<[^>]+>/g, "").trim();
    const a = answerMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (q && a) faqs.push({ q, a });
  }
  return faqs;
}

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const slugs = await getAllSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: { absolute: "Post não encontrado | Lumia" } };
  const url = `${site.url}/blog/${slug}`;
  const coverUrl = post.cover ? new URL(post.cover, site.url).toString() : site.logo;
  return {
    title: { absolute: `${post.title} | Blog Lumia` },
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url,
      siteName: site.name,
      locale: "pt_BR",
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: coverUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [coverUrl],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const all = await getPosts(24);
  const others = all.filter((p) => p.slug !== post.slug);
  // mesma categoria primeiro, depois outros — para os dois blocos
  const sameCategory = others.filter((p) => p.category === post.category);
  const different = others.filter((p) => p.category !== post.category);
  const internalLinks = [...sameCategory, ...different].slice(0, 4); // bloco "Leia também"
  const related = [...sameCategory, ...different].slice(0, 7).slice(4);  // cards no rodapé (sem repetir os de cima)

  const hasContent = !!post.content?.trim();
  // o HTML salvo repete o título e o rótulo que a página já mostra
  const corpo = post.content
    ?.replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, "")
    .replace(/<span[^>]*class="blog-category"[^>]*>[\s\S]*?<\/span>/i, "");
  const faqs = post.content ? extractFaqs(post.content) : [];
  const postUrl = `${site.url}/blog/${post.slug}`;
  const coverUrl = post.cover ? new URL(post.cover, site.url).toString() : site.logo;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": postUrl,
    headline: post.title,
    description: post.excerpt,
    url: postUrl,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "pt-BR",
    image: { "@type": "ImageObject", url: coverUrl, width: 1200, height: 630 },
    author: {
      "@type": "Person",
      name: post.author,
      worksFor: { "@type": "Organization", name: site.name, url: site.url },
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: site.logo },
    },
    isPartOf: { "@type": "Blog", "@id": `${site.url}/blog`, name: "Blog Lumia", url: `${site.url}/blog` },
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
    articleSection: post.category,
    keywords: post.title.toLowerCase().split(" ").filter(w => w.length > 4).join(", "),
  };

  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  } : null;

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <article>
        <Container className="pt-[124px] lg:pt-[140px]">
          <Crumbs
            items={[
              { label: "Conteúdo", href: "/conteudo" },
              { label: "Blog", href: "/blog" },
              { label: post.category, href: `/blog/categoria/${CATEGORY_URL_SLUG[post.category]}` },
              { label: post.title },
            ]}
          />
          <h1 className="max-w-[1000px] text-[clamp(32px,4.4vw,58px)] font-semibold leading-[1.08] tracking-[-0.04em] text-[#183A51]">
            {post.title}
          </h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[#183A51]/55">
            <span className="font-semibold" style={{ color: categoryColors[post.category] }}>{post.category}</span>
            <span>{post.author}</span>
            <span>{formatPostDate(post.date)}</span>
            <span>{post.readMinutes} min de leitura</span>
          </p>
          {post.cover && (
            <div className="relative mt-8 aspect-[1200/630] max-w-[900px] overflow-hidden rounded-[28px] bg-[#F3F6F8]">
              <Image src={post.cover} alt={post.title} fill priority sizes="(max-width: 960px) 100vw, 900px" className="object-cover" />
            </div>
          )}
        </Container>

        <Container className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 max-w-[760px]">
            <p className="mb-8 text-[19px] font-medium leading-[1.6] text-[#183A51] md:text-[21px]">{post.excerpt}</p>

            {hasContent ? (
              <div className="blog-prose blog-post !mx-0" dangerouslySetInnerHTML={{ __html: corpo! }} />
            ) : (
              <p className="rounded-[28px] bg-[#F3F6F8] p-8 text-[15px] text-[#183A51]/65">
                Conteúdo completo deste artigo em breve.
              </p>
            )}

            {post.videoUrl && (
              <div className="mt-14 border-t border-[#183A51]/10 pt-10">
                <h2 className="mb-5 text-[24px] font-semibold tracking-[-0.03em] text-[#183A51]">Veja na prática, dentro do sistema</h2>
                {youtubeId(post.videoUrl) ? (
                  <div className="relative aspect-video w-full overflow-hidden rounded-[28px]">
                    <iframe
                      src={`https://www.youtube.com/embed/${youtubeId(post.videoUrl)}`}
                      title={`Tutorial: ${post.title}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  </div>
                ) : (
                  <video controls playsInline preload="none" className="w-full rounded-[28px]">
                    <source src={post.videoUrl} type="video/mp4" />
                  </video>
                )}
              </div>
            )}
          </div>

          <aside className="space-y-3 lg:sticky lg:top-[100px]">
            <LinkPanel title="Leia também" links={internalLinks.map((p) => ({ href: `/blog/${p.slug}`, label: p.title }))} />
          </aside>
        </Container>

        {related.length > 0 && (
          <Container className="mt-20">
            <h2 className="mb-8 text-[clamp(28px,3.4vw,44px)] font-semibold tracking-[-0.04em] text-[#183A51]">Continue lendo</h2>
            <BlogList posts={related} hideFilter />
          </Container>
        )}
      </article>
    </PageShell>
  );
}
