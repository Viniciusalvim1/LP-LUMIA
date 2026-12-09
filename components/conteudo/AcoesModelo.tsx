"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";

export function BaixarPlanilha({ href, slug }: { href: string; slug: string }) {
  return (
    <a
      href={href}
      download
      onClick={() => track("cta_click", { location: "modelo-download", slug })}
      className="mt-8 inline-flex rounded-full bg-[#183A51] px-7 py-4 text-[16px] font-semibold text-white transition-colors hover:bg-[#102a3b]"
    >
      Baixar planilha (.xlsx)
    </a>
  );
}

export function CopiarTexto({ texto }: { texto: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(texto);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
      }}
      className="shrink-0 cursor-pointer rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#183A51] hover:bg-[#E9F3F0]"
    >
      {copiado ? "Copiado ✓" : "Copiar"}
    </button>
  );
}
