/**
 * Faixa "Monte seu kit" entre a hero e a seção do kit, imitando a referência:
 * linha sutil de ponta a ponta no fim da hero, texto grande mas moderado,
 * centralizado e branco sobre grafite, e outra linha igual embaixo do texto.
 * Sem animação, sem foto, sem eyebrow/subtítulo — a seção do kit segue na
 * mesma cor, sem emenda.
 */
export default function CinematicKitTransition() {
  return (
    <section aria-label="Monte seu kit" className="bg-[#141414] text-white">
      <div className="h-px w-full bg-white/15" aria-hidden />
      <h2
        className="whitespace-nowrap px-4 py-10 text-center font-display font-bold leading-none tracking-tight text-white sm:py-12"
        style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
      >
        Monte seu kit
      </h2>
      <div className="h-px w-full bg-white/15" aria-hidden />
    </section>
  );
}
