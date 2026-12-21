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
  const stickyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set([card1Ref.current, card2Ref.current, card3Ref.current], {
          x: 0,
          y: 0,
          opacity: 1,
        });
        return;
      }

      gsap.set(card1Ref.current, { xPercent: -120, opacity: 0 });
      gsap.set(card2Ref.current, { y: 80, opacity: 0 });
      gsap.set(card3Ref.current, { xPercent: 120, opacity: 0 });
      gsap.set(titleRef.current, { y: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: stickyRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          pinSpacing: false,
          scrub: 1.2,
        },
      });

      // Background lightens from a soft brand-blue tint to white across the scroll.
      tl.to(stickyRef.current, { backgroundColor: "#FFFFFF", duration: 1, ease: "none" }, 0);

      // Inverse parallax: title rises 40px while the user scrolls down,
      // so the text feels closer to the camera than the images.
      tl.to(titleRef.current, { y: -40, duration: 1, ease: "none" }, 0);

      // Cards enter in sequence, staggered by scrub percentage.
      tl.to(card1Ref.current, { xPercent: 0, opacity: 1, duration: 0.2 }, 0.2);
      tl.to(card2Ref.current, { y: 0, opacity: 1, duration: 0.2 }, 0.45);
      tl.to(card3Ref.current, { xPercent: 0, opacity: 1, duration: 0.2 }, 0.7);

      // Hold the final composition until the section releases.
      tl.to({}, { duration: 0.1 }, 0.9);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cards = [
    { ref: card1Ref, src: card1Src, alt: card1Alt, label: card1Label },
    { ref: card2Ref, src: card2Src, alt: card2Alt, label: card2Label },
    { ref: card3Ref, src: card3Src, alt: card3Alt, label: card3Label },
  ];

  return (
    <section ref={sectionRef} className="relative h-[300vh] bg-[#EAF2FF]" aria-label={title}>
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden bg-[#EAF2FF] px-4 pb-10 pt-28 text-[#101114] sm:px-6"
      >
        <h2
          ref={titleRef}
          className="relative z-10 text-center font-display font-extrabold leading-[1.02] tracking-tight will-change-transform"
          style={{ fontSize: "clamp(3rem, 8vw, 6rem)", textWrap: "balance" }}
        >
          {title}
        </h2>

        <div className="mt-8 flex w-full max-w-6xl items-end justify-center gap-2 sm:mt-12 sm:gap-6">
          {cards.map((card, i) => (
            <div
              key={i}
              ref={card.ref}
              className="relative aspect-[3/5] w-full max-w-[360px] shrink overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(23,105,255,0.18)] ring-1 ring-black/5 will-change-transform sm:aspect-[3/4] sm:rounded-3xl"
              style={{ maxHeight: "480px" }}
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
      </div>
    </section>
  );
}
