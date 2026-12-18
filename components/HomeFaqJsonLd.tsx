import { site } from "@/lib/site";
import { faqs } from "@/content/faq";

// FAQ da Lumia em Schema.org, só na home.
export default function HomeFaqJsonLd() {
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(faqPage).replace(/</g, "\\u003c"),
      }}
    />
  );
}
