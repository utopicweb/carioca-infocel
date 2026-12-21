"use client";

import { useEffect, useRef } from "react";

/**
 * Transição hero -> monte seu kit, refeita do zero.
 *
 * Nada de seção sticky de tela cheia: é uma faixa curta em fluxo normal,
 * rente ao fim da hero. Ao rolar, uma onda azul sobe só na parte inferior
 * da faixa (nunca vira tela de cor chapada) e desemboca na mesma
 * superfície azul-escura que a seção do kit herda — sem bloco preto
 * próprio, sem emenda atrás do título e sem vazio.
 */
export default function ScrollGradientReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const waveRef = useRef<SVGSVGElement>(null);
  const waveBackRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wave = waveRef.current;
    const waveBack = waveBackRef.current;
    if (!section || !wave || !waveBack) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const render = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Progresso curto: começa quando a faixa encosta na base da tela
      // (rente à hero que está saindo) e completa com ~45% de tela rolada.
      const raw = reduced ? 1 : (vh - rect.top) / (vh * 0.45);
      const p = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - p, 3);
      // A onda sobe de 72% (quase escondida) até 12% da altura da faixa:
      // sempre uma onda na parte inferior, nunca cobre a tela.
      const y = 72 - eased * 60;
      wave.style.transform = `translateY(${y}%)`;
      waveBack.style.transform = `translateY(${y + 10}%)`;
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
      className="relative h-[24svh] min-h-[170px] overflow-hidden"
    >
      {/* Onda de trás, mais clara e deslocada */}
      <svg
        ref={waveBackRef}
        className="absolute inset-x-0 bottom-0 h-full w-full will-change-transform"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{ transform: "translateY(82%)" }}
      >
        <path
          d="M0,150 C240,70 480,210 720,140 C960,70 1200,200 1440,120 L1440,320 L0,320 Z"
          fill="#398BFF"
          opacity="0.28"
        />
      </svg>
      {/* Onda principal: crista luminosa, corpo azul, base fundindo na
          mesma superfície da seção seguinte */}
      <svg
        ref={waveRef}
        className="absolute inset-x-0 bottom-0 h-full w-full will-change-transform"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{ transform: "translateY(72%)" }}
      >
        <defs>
          <linearGradient id="kit-wave" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#398BFF" />
            <stop offset="38%" stopColor="#1769FF" />
            <stop offset="78%" stopColor="#0A2456" />
            <stop offset="100%" stopColor="#0B1B3A" />
          </linearGradient>
        </defs>
        <path
          d="M0,170 C260,90 500,230 740,160 C980,90 1210,215 1440,140 L1440,320 L0,320 Z"
          fill="url(#kit-wave)"
        />
        <path
          d="M0,170 C260,90 500,230 740,160 C980,90 1210,215 1440,140"
          fill="none"
          stroke="#7DB8FF"
          strokeWidth="3"
          opacity="0.8"
        />
      </svg>
    </section>
  );
}
