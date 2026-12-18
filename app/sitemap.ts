import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllPostsMeta, CATEGORY_SLUG } from "@/lib/blog";
import { calculadoras } from "@/content/conteudo/calculadoras";
import { glossario } from "@/content/conteudo/glossario";
import { guias } from "@/content/conteudo/guias";
import { modelos } from "@/content/conteudo/modelos";
import { temas } from "@/content/conteudo/temas";

// Gerado a cada pedido. Com revalidate o sitemap ficou dias sem atualizar na
// Vercel e os posts novos não entravam; o Google pede pouco este arquivo,
// então gerar na hora custa uma consulta e garante que todo post publicado
// apareça.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`,                lastModified: now, changeFrequency: "weekly",  priority: 1 },
    { url: `${SITE_URL}/sobre`,           lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/afiliados`,       lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/funcionalidades`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/blog`,            lastModified: now, changeFrequency: "weekly",  priority: 0.8 },
    { url: `${SITE_URL}/privacidade`,     lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${SITE_URL}/termos`,          lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
  ];

  let postRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await getAllPostsMeta();
    postRoutes = posts.map(({ slug, publishedAt }) => ({
      url: `${SITE_URL}/blog/${slug}`,
      lastModified: publishedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  } catch {
    postRoutes = [];
  }

  const categoryRoutes: MetadataRoute.Sitemap = Object.keys(CATEGORY_SLUG).map((slug) => ({
    url: `${SITE_URL}/blog/categoria/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const contentRoutes: MetadataRoute.Sitemap = [
    "conteudo", "guias", "glossario", "calculadoras", "modelos",
    ...temas.map((t) => `conteudo/${t.id}`),
    ...guias.map((g) => `guias/${g.slug}`),
    ...glossario.map((t) => `glossario/${t.slug}`),
    ...calculadoras.map((c) => `calculadoras/${c.slug}`),
    ...modelos.map((m) => `modelos/${m.slug}`),
  ].map((path) => ({
    url: `${SITE_URL}/${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...contentRoutes, ...categoryRoutes, ...postRoutes];
}
