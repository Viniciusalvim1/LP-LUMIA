import type { Metadata } from "next";
import Link from "next/link";
import { Container, JsonScript, LinkPanel, PageHero, PageShell } from "@/components/site/ui";
import { company, site } from "@/lib/site";
import { lpFounder } from "@/content/lp";
import { SIGNUP_URL } from "@/components/nova/links";

// Página "Sobre": diz ao Google (e às IAs) o que é a Lumia, de quem é e
// onde estão os perfis oficiais. É a página que ancora a marca "Lumia".
// Só fatos que já aparecem no site; nada de número ou nome novo aqui.

export const metadata: Metadata = {
  title: { absolute: "Sobre a Lumia: sistema de gestão para clínicas de estética" },
  description:
    "Conheça a Lumia, empresa de Belo Horizonte que criou o sistema de gestão all-in-one para clínicas de estética, laser e emagrecimento. História, números e dados da empresa.",
  alternates: { canonical: "/sobre" },
};

const NUMEROS = [
  { v: "+100", l: "clínicas usando a Lumia" },
  { v: "+60 mil", l: "pacientes cadastrados" },
  { v: "+190 mil", l: "sessões realizadas" },
  { v: "+R$ 22 mi", l: "em vendas registradas" },
];

export default function SobrePage() {
  const aboutPage = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${site.url}/sobre#page`,
    url: `${site.url}/sobre`,
    name: "Sobre a Lumia",
    inLanguage: "pt-BR",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    mainEntity: { "@id": `${site.url}/#organization` },
  };

  return (
    <PageShell>
      <JsonScript data={aboutPage} />
      <PageHero
        crumbs={[{ label: "Sobre a Lumia" }]}
        title="Sobre a Lumia"
        lead={site.oneLiner}
      />

      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
          <div className="max-w-[760px] space-y-10 text-[17px] leading-[1.7] text-[#183A51]/80">
            <section>
              <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-[#183A51]">O que é a Lumia</h2>
              <p className="mt-4">
                A Lumia é um sistema de gestão (CRM) feito para clínicas de estética, depilação a laser e
                emagrecimento. Agenda, funil de vendas, contratos com assinatura digital, financeiro com DRE,
                prontuários, automações de WhatsApp e uma IA própria ficam no mesmo lugar, para a clínica não
                precisar de cinco sistemas e uma planilha.
              </p>
              <p className="mt-4">
                A empresa é de Belo Horizonte (MG) e atende clínicas de todo o Brasil. O site oficial é o{" "}
                <Link href="/" className="font-semibold text-[#183A51] underline underline-offset-4">lumiaclin.com.br</Link> e
                o sistema fica em{" "}
                <a href={site.appUrl} className="font-semibold text-[#183A51] underline underline-offset-4">
                  app.lumiaclin.com.br
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-[#183A51]">De onde veio</h2>
              <p className="mt-4">
                A ideia da Lumia veio de dentro de uma clínica. O {lpFounder.name}, {lpFounder.role.toLowerCase()},
                é médico há mais de 30 anos e dono de consultório e de uma rede de clínicas. Depois de testar um
                sistema atrás do outro, decidiu construir o que faltava:
              </p>
              <blockquote className="mt-4 border-l-4 border-[#4CB794] pl-5 italic text-[#183A51]">
                “{lpFounder.closing}”
              </blockquote>
            </section>

            <section>
              <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-[#183A51]">A Lumia em números</h2>
              <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {NUMEROS.map((n) => (
                  <li key={n.l} className="rounded-2xl bg-[#F3F6F8] p-5">
                    <p className="text-[26px] font-semibold tracking-[-0.03em] text-[#183A51]">{n.v}</p>
                    <p className="mt-1 text-[14px] leading-snug text-[#183A51]/70">{n.l}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-[#183A51]">Dados da empresa</h2>
              <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-[180px_1fr]">
                <dt className="font-semibold text-[#183A51]">Razão social</dt>
                <dd>{company.legalName}</dd>
                <dt className="font-semibold text-[#183A51]">CNPJ</dt>
                <dd>{company.cnpj}</dd>
                <dt className="font-semibold text-[#183A51]">Endereço</dt>
                <dd>
                  {company.address}, {company.city}/{company.state}, CEP {company.cep}
                </dd>
                <dt className="font-semibold text-[#183A51]">E-mail</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>
                </dd>
              </dl>
            </section>
          </div>

          <aside className="space-y-6">
            <LinkPanel
              title="Conheça mais"
              links={[
                { href: "/funcionalidades", label: "Funcionalidades da Lumia", text: "Tudo o que o sistema faz, módulo por módulo." },
                { href: "/blog", label: "Blog Lumia", text: "Gestão, marketing e vendas para clínicas de estética." },
                { href: "/calculadoras", label: "Calculadoras gratuitas", text: "Preço de procedimento, comissão, faltas e mais." },
              ]}
            />
            <LinkPanel
              title="Lumia nas redes"
              links={[
                { href: site.social.instagram, label: "Instagram da Lumia" },
                { href: site.social.linkedin, label: "LinkedIn da Lumia" },
              ]}
            />
            <a
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-local="sobre-cta"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#183A51] px-7 py-4 text-[16px] font-semibold text-white"
            >
              Testar a Lumia grátis
            </a>
          </aside>
        </div>
      </Container>
    </PageShell>
  );
}
