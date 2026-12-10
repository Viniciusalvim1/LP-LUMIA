// LP de anúncio, seção 3 (StoryBrand: problema interno). Curta, na voz dela,
// e termina tirando a culpa da pessoa e pondo no método.
export default function PesoInterno() {
  return (
    <section className="px-3 pb-24 sm:px-4 sm:pb-32" style={{ fontFamily: "var(--font-display)" }}>
      <div className="mx-auto max-w-[1600px] rounded-[28px] bg-[#183A51] px-6 py-16 text-center sm:rounded-[36px] sm:px-12 sm:py-24">
        <p className="mx-auto max-w-[980px] text-[clamp(26px,3.6vw,48px)] font-semibold leading-[1.15] tracking-[-0.03em] text-white">
          Você abriu a clínica para cuidar de pessoas.{" "}
          <span className="text-white/55">
            Hoje passa o dia respondendo mensagem, conferindo caderno e ainda fecha o mês sem saber se deu lucro.
          </span>
        </p>
        <p className="mx-auto mt-8 max-w-[620px] text-[17px] leading-[1.6] text-[#7FE0BF] sm:text-[19px]">
          Não é falta de esforço. É falta de um sistema feito para o jeito que uma clínica de estética funciona.
        </p>
      </div>
    </section>
  );
}
