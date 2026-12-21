"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollCameraProps = {
  card1Src: string;
  card2Src: string;
  card3Src: string;
  title?: string;
  card1Alt?: string;
  card2Alt?: string;
  card3Alt?: string;
  card1Label?: string;
  card2Label?: string;
  card3Label?: string;
};

/**
 * Compact services section: one title, three cards entering on scroll.
 * No pinning/sticky tall track — that duplicated the title in full-page
 * captures and left a huge empty scroll void.
 */
export default function ScrollCamera({
  card1Src,
  card2Src,
  card3Src,
  title = "Perto de você.",
  card1Alt = "",
  card2Alt = "",
  card3Alt = "",
  card1Label,
  card2Label,
  card3Label,
}: ScrollCameraProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });

      tl.from(titleRef.current, { y: 36, opacity: 0, duration: 0.7 }, 0)
        .from(card1Ref.current, { xPercent: -45, opacity: 0, duration: 0.8 }, 0.15)
        .from(card2Ref.current, { y: 70, opacity: 0, duration: 0.8 }, 0.3)
        .from(card3Ref.current, { xPercent: 45, opacity: 0, duration: 0.8 }, 0.45);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cards = [
    { ref: card1Ref, src: card1Src, alt: card1Alt, label: card1Label },
    { ref: card2Ref, src: card2Src, alt: card2Alt, label: card2Label },
    { ref: card3Ref, src: card3Src, alt: card3Alt, label: card3Label },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF2FF] to-white px-4 py-16 text-[#101114] sm:px-6 sm:py-20"
      aria-label={title}
    >
      <h2
        ref={titleRef}
        className="relative z-10 text-center font-display font-extrabold leading-[1.02] tracking-tight will-change-transform"
        style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", textWrap: "balance" }}
      >
        {title}
      </h2>

      <div className="mx-auto mt-10 flex w-full max-w-6xl items-end justify-center gap-2 sm:mt-12 sm:gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            ref={card.ref}
            className="relative aspect-[3/5] w-full max-w-[360px] shrink overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(23,105,255,0.18)] ring-1 ring-black/5 will-change-transform sm:aspect-[3/4] sm:rounded-3xl"
            style={{ maxHeight: "460px" }}
          >
            <Image
              src={card.src}
              alt={card.alt}
              fill
              sizes="(max-width: 768px) 33vw, 360px"
              className="object-cover"
            />
            {card.label && (
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pb-4 pt-14 text-left font-display text-base font-extrabold text-white sm:px-6 sm:pb-6 sm:text-2xl">
                {card.label}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
