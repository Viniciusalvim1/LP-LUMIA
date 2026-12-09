// Peças compartilhadas das páginas internas, no mesmo visual da home:
// fundo branco, título grande à esquerda e cartões arredondados.
import Navbar from "@/components/Navbar";
import NovaFooter from "@/components/nova/NovaFooter";
import { site } from "@/lib/site";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white" style={{ fontFamily: "var(--font-display)" }}>
      <Navbar expandAtTop />
      <main data-navbar-theme="light" className="pb-20 lg:pb-28">{children}</main>
      <div data-navbar-theme="dark"><NovaFooter /></div>
    </div>
  );
}

export function JsonScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export type Crumb = { label: string; href?: string };

export function Crumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Início", href: "/" }, ...items];
  return (
    <>
      <JsonScript
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: `${site.url}${c.href}` } : {}),
          })),
        }}
      />
      <nav aria-label="Você está em" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 text-[14px] text-[#183A51]/55">
          {all.map((c, i) => (
            <li key={c.label} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">›</span>}
              {c.href && i < all.length - 1 ? (
                <a href={c.href} className="hover:text-[#183A51]">{c.label}</a>
              ) : (
                <span className="text-[#183A51]">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1400px] px-5 sm:px-10 ${className}`}>{children}</div>;
}

export function PageHero({
  crumbs,
  title,
  lead,
  aside,
  children,
}: {
  crumbs: Crumb[];
  title: React.ReactNode;
  lead?: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Container className="pb-12 pt-[124px] lg:pb-16 lg:pt-[140px]">
      <Crumbs items={crumbs} />
      <div className={aside ? "grid gap-10 lg:grid-cols-[1fr_480px] lg:items-start" : ""}>
        <div>
          <h1 className="max-w-[900px] text-[clamp(36px,5vw,68px)] font-semibold leading-[1.04] tracking-[-0.045em] text-[#183A51]">
            {title}
          </h1>
          {lead && <p className="mt-5 max-w-[680px] text-[17px] leading-[1.65] text-[#183A51]/70 sm:text-[19px]">{lead}</p>}
          {children}
        </div>
        {aside}
      </div>
    </Container>
  );
}

export function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto grid max-w-[1400px] gap-3 px-3 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">{children}</div>;
}

export function Card({
  href,
  title,
  text,
  meta,
}: {
  href: string;
  title: string;
  text: string;
  meta?: string;
}) {
  return (
    <a href={href} className="group flex flex-col rounded-[28px] bg-[#F3F6F8] p-7 transition-colors hover:bg-[#E9F3F0]">
      <h2 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#183A51] sm:text-[28px]">{title}</h2>
      <p className="mt-3 text-[16px] leading-[1.6] text-[#183A51]/65">{text}</p>
      <span className="mt-auto flex items-center justify-between gap-4 pt-7 text-[14px] font-semibold text-[#2f8f6f]">
        {meta ?? "Abrir"}
        <Arrow />
      </span>
    </a>
  );
}

// Lista de links dentro de um cartão cinza (barra lateral, "veja também").
export function LinkPanel({ title, links }: { title: string; links: { href: string; label: string; text?: string }[] }) {
  if (links.length === 0) return null;
  return (
    <div className="rounded-[28px] bg-[#F3F6F8] p-6">
      <p className="mb-2 text-[14px] font-semibold text-[#183A51]/55">{title}</p>
      <ul>
        {links.map((l) => (
          <li key={l.href} className="border-t border-[#183A51]/8 first:border-0">
            <a href={l.href} className="group flex items-center justify-between gap-4 py-3 text-[#183A51]">
              <span>
                <span className="block text-[16px] font-semibold leading-snug">{l.label}</span>
                {l.text && <span className="mt-1 block text-[14px] leading-snug text-[#183A51]/60">{l.text}</span>}
              </span>
              <span className="text-[#2f8f6f]"><Arrow /></span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
