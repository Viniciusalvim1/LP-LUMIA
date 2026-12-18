import type { Metadata } from "next";
import FeaturesSidebar from "@/components/features/FeaturesSidebar";
import FeatureBlock from "@/components/features/FeatureBlock";
import TrustSection from "@/components/features/TrustSection";
import IntegrationsSection from "@/components/features/IntegrationsSection";
import { PageHero, PageShell } from "@/components/site/ui";
import { featureCategories, allFeatures } from "@/content/features";

export const metadata: Metadata = {
  title: { absolute: "Funcionalidades da Lumia: CRM para clínicas de estética" },
  description:
    "Conheça em detalhe tudo que o Lumia faz: agenda, funil de vendas, vendas, financeiro, clientes 360º, atendimento com assinatura digital, automações e relatórios.",
  alternates: { canonical: "/funcionalidades" },
};

export default function FuncionalidadesPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Funcionalidades" }]}
        title="Tudo que a Lumia faz pela sua clínica"
        lead="Da captação do lead ao pós-atendimento: agenda, vendas, financeiro, clientes e automações em um só sistema."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {featureCategories.map((c) => (
            <a
              key={c.id}
              href={`#${c.features[0].id}`}
              className="rounded-full bg-[#F3F6F8] px-5 py-2.5 text-[14px] font-semibold text-[#183A51] transition-colors hover:bg-[#E9F3F0]"
            >
              {c.label}
            </a>
          ))}
        </div>
      </PageHero>

      {/* ── Corpo: sidebar + features ── */}
      <div className="bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:pl-8 lg:pr-12 py-8 lg:py-14">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 xl:gap-16">
            <FeaturesSidebar />

            <div className="flex-1 min-w-0 max-w-[860px]">
              {featureCategories.map((cat) => (
                <div key={cat.id}>
                  {/* Divisor de categoria */}
                  <div className="flex items-center gap-4 py-8 first:pt-0">
                    <h2
                      className="text-[14px] font-semibold uppercase tracking-widest text-[#4CB794] shrink-0"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {cat.label}
                    </h2>
                    <div className="flex-1 h-px bg-gray-200" />
                  </div>

                  {cat.features.map((feature) => (
                    <FeatureBlock
                      key={feature.id}
                      feature={feature}
                      index={allFeatures.indexOf(feature)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Confiança ── */}
      <TrustSection />

      {/* ── Integrações ── */}
      <IntegrationsSection />
    </PageShell>
  );
}
