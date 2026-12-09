import type { Metadata } from "next";
import { Container, PageHero, PageShell } from "@/components/site/ui";
import { glossario } from "@/content/conteudo/glossario";

export const metadata: Metadata = {
  title: "Glossário de gestão para clínicas de estética",
  description: "Termos de agenda, financeiro, vendas e marketing explicados com exemplo de clínica de estética.",
  alternates: { canonical: "/glossario" },
};

const inicial = (s: string) => s.normalize("NFD")[0].toUpperCase();

export default function GlossarioPage() {
  const ordenados = [...glossario].sort((a, b) => a.termo.localeCompare(b.termo, "pt-BR"));
  const letras = [...new Set(ordenados.map((t) => inicial(t.termo)))];

  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Conteúdo", href: "/conteudo" }, { label: "Glossário de gestão" }]}
        title="Glossário de gestão"
        lead="Os termos que aparecem na rotina da clínica, em linguagem direta e com exemplo."
      >
        <nav aria-label="Ir para a letra" className="mt-8 flex flex-wrap gap-2">
          {letras.map((l) => (
            <a key={l} href={`#letra-${l}`} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F6F8] text-[15px] font-semibold text-[#183A51] hover:bg-[#E9F3F0]">
              {l}
            </a>
          ))}
        </nav>
      </PageHero>
      <Container>
        {letras.map((letra) => (
          <section key={letra} id={`letra-${letra}`} className="grid scroll-mt-28 gap-4 border-t border-[#183A51]/10 py-8 lg:grid-cols-[160px_1fr]">
            <h2 className="text-[40px] font-semibold tracking-[-0.04em] text-[#183A51]">{letra}</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ordenados.filter((t) => inicial(t.termo) === letra).map((t) => (
                <li key={t.slug} className="flex">
                  <a href={`/glossario/${t.slug}`} className="w-full rounded-[22px] bg-[#F3F6F8] p-5 hover:bg-[#E9F3F0]">
                    <span className="block text-[18px] font-semibold text-[#183A51]">{t.termo}</span>
                    <span className="mt-2 line-clamp-3 block text-[14px] leading-[1.6] text-[#183A51]/65">{t.definicao}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Container>
    </PageShell>
  );
}
