import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LpMobile from "@/components/lpm/LpMobile";
import { historia, historias } from "@/components/lpv2/historias";

// LPs de anúncio por depoimento: /lp/dr-alexandre, /lp/franciene, /lp/rafael.
// Cada anúncio de vídeo leva à página da mesma pessoa. Só tráfego pago: fora
// do Google.
export const dynamicParams = false;

export function generateStaticParams() {
  return historias.map((h) => ({ slug: h.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const h = historia((await params).slug);
  if (!h) return {};
  return { title: h.meta.titulo, description: h.meta.descricao, robots: { index: false, follow: false } };
}

export default async function LpDepoimento({ params }: Props) {
  const h = historia((await params).slug);
  if (!h) notFound();
  return <LpMobile h={h} />;
}
