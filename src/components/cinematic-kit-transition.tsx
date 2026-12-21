"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Transição cinematográfica hero -> monte seu kit.
 * Desliza e só o texto "Monte seu kit" entra, grande, centralizado e branco,
 * com linhas de ponta a ponta sobre grafite limpo, antes da seção do kit.
 */
export default function CinematicKitTransition() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      // Fundo caminha do preto da hero pro grafite da seção do kit.
      tl.fromTo(".ckt-bg", { opacity: 0 }, { opacity: 1, duration: 1 }, 0)
        // Texto entra linha por linha, subindo em máscara.
        .fromTo(
          ".ckt-line-inner",
          { yPercent: 115 },
          { yPercent: 0, duration: 0.9, stagger: 0.18 },
          0.05,
        )
        .fromTo(".ckt-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.8 }, 0.45);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} aria-label="Monte seu kit" className="relative h-[150svh] bg-[#141414] motion-reduce:h-[100svh]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="ckt-bg absolute inset-0 bg-[#141414] opacity-0" aria-hidden />
        <div className="ckt-text relative z-10 w-full text-center text-white">
          <div
            className="ckt-rule h-px w-full origin-center bg-white/15"
            aria-hidden
          />
          <h2
            className="whitespace-nowrap py-5 font-display font-bold leading-none tracking-tight text-white"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
          >
            <span className="block overflow-hidden pb-1">
              <span className="ckt-line-inner block">Monte seu kit</span>
            </span>
          </h2>
          <div
            className="ckt-rule h-px w-full origin-center bg-white/15"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
