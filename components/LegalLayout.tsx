import { Container, PageHero, PageShell } from "@/components/site/ui";
import { company } from "@/lib/site";

export interface LegalSection {
  heading: string;
  body: string[];
}

export default function LegalLayout({
  title,
  updatedAt,
  intro,
  sections,
}: {
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <PageShell>
      <PageHero crumbs={[{ label: title }]} title={title} lead={`Última atualização: ${updatedAt}`} />
      <Container>
        <div className="max-w-[760px]">
          <p className="mb-8 text-[17px] leading-[1.7] text-[#183A51]/80 md:text-[18px]">{intro}</p>

          {/* Identificação da empresa */}
          <div className="mb-10 rounded-[28px] bg-[#F3F6F8] p-6 text-[14px] leading-[1.7] text-[#183A51]/65">
            <p className="mb-1 font-semibold text-[#183A51]">{company.legalName}</p>
            <p>CNPJ: {company.cnpj} · NIRE: {company.nire}</p>
            <p>
              {company.address} — {company.city}/{company.state}, CEP {company.cep}
            </p>
          </div>

          <div className="flex flex-col gap-9">
            {sections.map((s, i) => (
              <section key={i}>
                <h2 className="mb-3 text-[22px] font-semibold tracking-[-0.02em] text-[#183A51]">
                  {i + 1}. {s.heading}
                </h2>
                <div className="flex flex-col gap-3">
                  {s.body.map((p, j) => (
                    <p key={j} className="text-[16px] leading-[1.75] text-[#183A51]/70">{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-12 border-t border-[#183A51]/10 pt-6 text-[14px] leading-[1.7] text-[#183A51]/55">
            Em caso de dúvidas, entre em contato pelo e-mail{" "}
            <a href="mailto:contato@lumiaclin.com.br" className="text-[#1673A3] underline underline-offset-2">
              contato@lumiaclin.com.br
            </a>.
          </p>
        </div>
      </Container>
    </PageShell>
  );
}
