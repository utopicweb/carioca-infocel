"use client";

import { useEffect, useRef } from "react";

/**
 * Transição hero -> monte seu kit, no efeito descrito por Erick:
 * ao deslizar, começa com um detalhe azul e depois caminha pro preto.
 *
 * Faixa em fluxo normal, rente ao fim da hero (nada vaza para dentro
 * dela: a colina começa escondida abaixo da faixa). Ao rolar, primeiro
 * aparece só a borda azul da colina — crista luminosa #398BFF com halo,
 * como um brilho/faixa azul subindo — e logo abaixo dela o interior
 * preto caminha e toma a faixa, desembocando no monte seu kit sobre o
 * preto. Não é tela azul chapada: azul é só o detalhe da borda, o
 * corpo é preto desde o início. A faixa é curta: com pouca rolagem a
 * colina assenta e o título do kit aparece, sem emenda.
 */
export default function ScrollGradientReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const hillRef = useRef<SVGSVGElement>(null);
  const hillBackRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const hill = hillRef.current;
    const hillBack = hillBackRef.current;
    if (!section || !hill || !hillBack) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const render = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Progresso bem curto: começa quando a faixa encosta na base da
      // tela e completa com ~30% de tela rolada, sem deslizar muito
      // no preto até o título e a foto do kit aparecerem.
      const raw = reduced ? 1 : (vh - rect.top) / (vh * 0.3);
      const p = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - p, 3);
      // A colina sobe de 84% (crista escondida abaixo da faixa, hero
      // limpa) até 4% (crista perto do topo da faixa, base fundindo
      // na superfície do kit). Altura e brilho bem perceptíveis.
      const y = 84 - eased * 80;
      hill.style.transform = `translateY(${y}%)`;
      hillBack.style.transform = `translateY(${y + 9}%)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      className="relative h-[20svh] min-h-[160px] overflow-hidden"
    >
      {/* Detalhe azul de trás: halo largo e suave atrás da crista */}
      <svg
        ref={hillBackRef}
        className="absolute inset-x-0 bottom-0 h-full w-full will-change-transform"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        style={{ transform: "translateY(93%)" }}
      >
        <path
          d="M0,520 L0,430 C300,420 430,190 720,175 C1010,190 1140,420 1440,430 L1440,520 Z"
          fill="#398BFF"
          opacity="0.22"
        />
      </svg>
      {/* Colina principal: detalhe azul só na borda (crista + halo),
          interior preto caminhando logo abaixo até o kit */}
      <svg
        ref={hillRef}
        className="absolute inset-x-0 bottom-0 h-full w-full will-change-transform"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        style={{
          transform: "translateY(84%)",
          filter: "drop-shadow(0 -18px 42px rgba(57,139,255,0.45))",
        }}
      >
        <defs>
          <linearGradient id="kit-hill" x1="0" y1="0" x2="0" y2="1">
            {/* Detalhe azul só na borda da crista... */}
            <stop offset="0%" stopColor="#398BFF" />
            <stop offset="7%" stopColor="#1769FF" />
            {/* ...e logo abaixo já caminha pro preto, que toma o resto */}
            <stop offset="20%" stopColor="#07142E" />
            <stop offset="38%" stopColor="#030303" />
            <stop offset="100%" stopColor="#030303" />
          </linearGradient>
          <filter id="kit-hill-glow" x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <path
          d="M0,520 L0,400 C340,395 470,105 720,88 C970,105 1100,395 1440,400 L1440,520 Z"
          fill="url(#kit-hill)"
        />
        {/* Halo da crista */}
        <path
          d="M0,400 C340,395 470,105 720,88 C970,105 1100,395 1440,400"
          fill="none"
          stroke="#398BFF"
          strokeWidth="26"
          opacity="0.55"
          filter="url(#kit-hill-glow)"
        />
        {/* Linha da crista */}
        <path
          d="M0,400 C340,395 470,105 720,88 C970,105 1100,395 1440,400"
          fill="none"
          stroke="#9CC9FF"
          strokeWidth="4"
          opacity="0.95"
        />
      </svg>
    </section>
  );
}
