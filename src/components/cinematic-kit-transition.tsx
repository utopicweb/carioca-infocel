"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Transição cinematográfica hero -> monte seu kit.
 * Desliza, o texto "Monte seu kit" entra grande, depois o quadro do kit
 * abre (em vez do celular) e desemboca na seção do kit em #141414.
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
        .fromTo(
          ".ckt-eyebrow,.ckt-sub",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.15 },
          0.35,
        )
        .fromTo(".ckt-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.8 }, 0.45)
        .fromTo(".ckt-glow", { opacity: 0.25, scale: 0.8 }, { opacity: 1, scale: 1.15, duration: 1.2 }, 0.2)
        // Segura o texto um instante, depois ele abre espaço pro kit.
        .to(".ckt-text", { scale: 1.28, opacity: 0, yPercent: -12, duration: 0.9, ease: "power2.inOut" }, 1.55)
        // O quadro do kit abre em vez do celular, expandindo até a tela.
        .fromTo(
          ".ckt-frame",
          { opacity: 0, scale: 0.62, clipPath: "inset(18% 22% 18% 22% round 28px)" },
          { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.15, ease: "power2.inOut" },
          1.6,
        )
        .to(".ckt-frame img", { scale: 1.06, duration: 1.15, ease: "power2.inOut" }, 1.6)
        // Fecha no grafite exato da seção, sem emenda.
        .to(".ckt-frame", { opacity: 0.25, duration: 0.45 }, 2.65)
        .to(".ckt-veil", { opacity: 1, duration: 0.45 }, 2.65);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} aria-label="Monte seu kit" className="relative h-[190svh] bg-[#141414] motion-reduce:h-[100svh]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="ckt-bg absolute inset-0 bg-[#141414] opacity-0" aria-hidden />
        <div
          className="ckt-glow pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25"
          style={{ background: "radial-gradient(circle, rgba(23,105,255,.38) 0%, rgba(23,105,255,.12) 45%, transparent 70%)" }}
          aria-hidden
        />
        {/* Quadro do kit que abre no fim da transição */}
        <div className="ckt-frame absolute inset-0 opacity-0" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/kit-board.webp" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[#141414]/35" />
        </div>
        <div className="ckt-veil absolute inset-0 bg-[#141414] opacity-0" aria-hidden />

        <div className="ckt-text relative z-10 px-6 text-center text-white">
          <p className="ckt-eyebrow text-[11px] font-bold uppercase tracking-[0.35em] text-[#398BFF] sm:text-xs">
            Acessórios · Assistência · Entrega no Rio
          </p>
          <div
            className="ckt-rule mx-auto mt-7 h-px w-[min(56rem,86vw)] origin-center bg-gradient-to-r from-transparent via-white/30 to-transparent"
            aria-hidden
          />
          <h2
            className="mt-6 whitespace-nowrap font-display font-extrabold leading-none tracking-tight"
            style={{ fontSize: "clamp(2.4rem, 8.5vw, 7.5rem)" }}
          >
            <span className="block overflow-hidden pb-2">
              <span className="ckt-line-inner block">
                Monte seu <span className="text-[#398BFF]">kit</span>
              </span>
            </span>
          </h2>
          <div
            className="ckt-rule mx-auto mt-4 h-px w-[min(56rem,86vw)] origin-center bg-gradient-to-r from-transparent via-white/30 to-transparent"
            aria-hidden
          />
          <p className="ckt-sub mx-auto mt-6 max-w-md text-base text-white/70 sm:text-lg">
            Escolha os acessórios do seu aparelho e monte do seu jeito.
          </p>
        </div>
      </div>
    </section>
  );
}
