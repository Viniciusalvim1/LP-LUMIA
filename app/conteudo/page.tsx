import type { Metadata } from "next";
import { Arrow, Container, PageHero, PageShell } from "@/components/site/ui";
import { calculadoras } from "@/content/conteudo/calculadoras";
import { glossario } from "@/content/conteudo/glossario";
import { guias } from "@/content/conteudo/guias";
import { modelos } from "@/content/conteudo/modelos";
import { temas, temaDoPost } from "@/content/conteudo/temas";
import { getPosts } from "@/lib/blog";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Conteúdo gratuito para clínicas de estética",
  description:
    "Blog, guias completos, glossário de gestão, calculadoras gratuitas, modelos e planilhas para clínicas de estética.",
  alternates: { canonical: "/conteudo" },
};

export default async function ConteudoPage() {
  const posts = await getPosts();
  const formatos = [
    { href: "/blog", nome: "Blog", texto: posts.length ? `${posts.length} artigos sobre gestão, marketing, vendas e atendimento.` : "Artigos sobre gestão, marketing, vendas e atendimento." },
    { href: "/guias", nome: "Guias completos", texto: `${guias.length} guias que cobrem um assunto inteiro, em etapas.` },
    { href: "/glossario", nome: "Glossário de gestão", texto: `${glossario.length} termos, cada um com definição e exemplo.` },
    { href: "/calculadoras", nome: "Calculadoras gratuitas", texto: `${calculadoras.length} contas com as premissas abertas e resultado na hora.` },
    { href: "/modelos", nome: "Modelos e planilhas", texto: `${modelos.length} modelos: planilhas, mensagens e checklists.` },
  ];

  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Conteúdo" }]}
        title={<>Conteúdo gratuito para a sua clínica</>}
        lead="De graça e sem cadastro. Escolha pelo formato ou pelo problema que você quer resolver."
        aside={
          <nav aria-label="Por formato" className="rounded-[28px] bg-[#F3F6F8] p-6">
            <p className="mb-2 text-[14px] font-semibold text-[#183A51]/55">Por formato</p>
            {formatos.map((f) => (
              <a key={f.href} href={f.href} className="group flex items-center justify-between gap-4 border-t border-[#183A51]/8 py-3.5 text-[#183A51]">
                <span>
                  <span className="block text-[17px] font-semibold">{f.nome}</span>
                  <span className="mt-0.5 block text-[14px] text-[#183A51]/60">{f.texto}</span>
                </span>
                <span className="text-[#2f8f6f]"><Arrow /></span>
              </a>
            ))}
          </nav>
        }
      />

      <Container>
        <h2 className="mb-8 text-[clamp(30px,4vw,52px)] font-semibold tracking-[-0.045em] text-[#183A51]">Por assunto</h2>
      </Container>

      <div className="mx-auto max-w-[1400px] space-y-3 px-3 sm:px-6">
        {temas.map((tema) => {
          const colunas = [
            {
              titulo: "Guias e artigos",
              links: [
                ...guias.filter((g) => g.tema === tema.id).map((g) => ({ href: `/guias/${g.slug}`, label: g.titulo })),
                ...posts.filter((p) => temaDoPost(p) === tema.id).map((p) => ({ href: `/blog/${p.slug}`, label: p.title })),
              ].slice(0, 5),
            },
            {
              titulo: "Termos",
              links: glossario.filter((t) => t.tema === tema.id).slice(0, 6).map((t) => ({ href: `/glossario/${t.slug}`, label: t.termo })),
            },
            {
              titulo: "Calculadoras e modelos",
              links: [
                ...calculadoras.filter((c) => c.tema === tema.id).map((c) => ({ href: `/calculadoras/${c.slug}`, label: c.nome })),
                ...modelos.filter((m) => m.tema === tema.id).map((m) => ({ href: `/modelos/${m.slug}`, label: m.nome })),
              ],
            },
          ].filter((c) => c.links.length > 0);

          return (
            <section key={tema.id} aria-labelledby={tema.id} className="grid gap-8 rounded-[28px] bg-[#F3F6F8] p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr_0.8fr_0.9fr]">
              <div>
                <h3 id={tema.id} className="text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#183A51]">{tema.nome}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#183A51]/65">{tema.resumo}</p>
                <a href={`/conteudo/${tema.id}`} className="group mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[#2f8f6f]">
                  Ver tudo do assunto <Arrow />
                </a>
              </div>
              {colunas.map((c) => (
                <div key={c.titulo}>
                  <p className="mb-3 text-[14px] text-[#183A51]/50">{c.titulo}</p>
                  <ul className="space-y-2.5">
                    {c.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className="text-[15px] leading-snug text-[#183A51] hover:text-[#2f8f6f]">{l.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
