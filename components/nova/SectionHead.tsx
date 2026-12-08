// Cabeçalho padrão das seções da nova home: título grande à esquerda,
// texto de apoio à direita (empilha no celular).
export default function SectionHead({
  title,
  children,
  id,
}: {
  title: React.ReactNode;
  children?: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-10 grid gap-5 px-2 sm:px-6 lg:mb-12 lg:grid-cols-[1fr_420px] lg:items-end">
      <h2 id={id} className="text-[clamp(34px,5vw,68px)] font-semibold leading-[1.03] tracking-[-0.045em] text-[#183A51]">
        {title}
      </h2>
      {children && <div className="text-[17px] leading-[1.6] text-[#183A51]/65">{children}</div>}
    </div>
  );
}
