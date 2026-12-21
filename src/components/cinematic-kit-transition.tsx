/**
 * Faixa "Monte seu kit" entre a hero e a seção do kit, imitando a referência:
 * linha sutil de ponta a ponta no fim da hero, texto grande mas moderado,
 * centralizado e branco sobre grafite, e outra linha igual embaixo do texto.
 * Sem animação, sem foto, sem eyebrow/subtítulo — a seção do kit segue na
 * mesma cor, sem emenda.
 */
export default function CinematicKitTransition() {
  return (
    <section
      aria-label="Monte seu kit"
      // Faixa (27svh) + seção do kit (73svh) = 100vh numa tela no desktop.
      className="bg-[#141414] text-white lg:flex lg:h-[27svh] lg:flex-col"
    >
      <div className="h-[2px] w-full bg-white/20" aria-hidden />
      <div className="flex items-center justify-center px-4 py-10 sm:py-16 lg:flex-1 lg:py-0">
        <h2
          className="whitespace-nowrap text-center font-display font-bold leading-none tracking-tight text-white"
          style={{ fontSize: "clamp(2.1rem, 10vw, 4.5rem)" }}
        >
          Monte seu kit
        </h2>
      </div>
      <div className="h-[2px] w-full bg-white/20" aria-hidden />
    </section>
  );
}
