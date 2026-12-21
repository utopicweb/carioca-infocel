"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ChevronDown, ShieldCheck, Sparkles } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type NavLink = { label: string; href: string };

/** Headline phase synced to the video timeline. `at` is a fraction of the
 *  video duration (0–1); `spread` pushes the words apart like the phone
 *  opening up (0 = assembled, 1 = fully exploded). */
export type HeroPhase = { at: number; text: string; spread?: number; eyebrow?: string };

type HeroProps = {
  videoSrc: string;
  posterSrc?: string;
  logoSrc?: string;
  logoAlt?: string;
  headline?: string;
  subHeadline?: string;
  navLinks?: NavLink[];
  /** When provided, the headline changes with the video phases and the
   *  words spread apart / come back together with the disassembly. */
  phases?: HeroPhase[];
  /** Internal logo/nav HUD. Hide when the page already has a global header. */
  showHud?: boolean;
};

const defaultNavLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Projetos", href: "/loja" },
  { label: "Contato", href: "/assistencia" },
];

export default function Hero({
  videoSrc,
  posterSrc,
  logoSrc = "/images/logo-cariocas-infocel.png",
  logoAlt = "Cariocas Infocel",
  headline = "Tecnologia em movimento.",
  subHeadline = "Acessórios e assistência técnica para o seu celular, sem complicação.",
  navLinks = defaultNavLinks,
  phases,
  showHud = true,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLSpanElement>(null);
  const enteredRef = useRef(false);
  const [phaseIndex, setPhaseIndex] = useState(0);

  const activeHeadline = phases ? phases[phaseIndex].text : headline;
  const activeSpread = phases ? (phases[phaseIndex].spread ?? 0) : 0;
  const activeEyebrow = phases ? phases[phaseIndex].eyebrow : undefined;

  // Entrance timeline (runs once).
  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll<HTMLElement>(".hero-word");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(
          [overlayRef.current, hudRef.current, eyebrowRef.current, subRef.current, actionsRef.current, scrollRef.current],
          { opacity: 1, y: 0 },
        );
        if (words) gsap.set(words, { clipPath: "inset(0% 0 0 0)" });
        enteredRef.current = true;
        return;
      }

      gsap.set(overlayRef.current, { opacity: 0 });
      if (hudRef.current) gsap.set(hudRef.current, { opacity: 0, y: -30 });
      if (words) gsap.set(words, { clipPath: "inset(100% 0 0 0)" });
      gsap.set(eyebrowRef.current, { opacity: 0, y: 16 });
      gsap.set(subRef.current, { opacity: 0, y: 24 });
      gsap.set(actionsRef.current, { opacity: 0, y: 24 });
      gsap.set(scrollRef.current, { opacity: 0 });

      // 0.4s of silence before anything moves.
      const tl = gsap.timeline({
        delay: 0.4,
        defaults: { ease: "power3.out" },
        onComplete: () => {
          enteredRef.current = true;
        },
      });

      tl.to(overlayRef.current, { opacity: 1, duration: 0.8, ease: "power2.out" }, 0);
      if (hudRef.current) tl.to(hudRef.current, { opacity: 1, y: 0, duration: 0.7 }, 0.3);
      tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.6 }, 0.45);
      if (words) {
        tl.to(words, { clipPath: "inset(0% 0 0 0)", duration: 0.9, stagger: 0.08 }, 0.55);
      }
      tl.to(subRef.current, { opacity: 1, y: 0, duration: 0.8 }, ">+0.2");
      tl.to(actionsRef.current, { opacity: 1, y: 0, duration: 0.8 }, ">-0.45");
      tl.to(scrollRef.current, { opacity: 1, duration: 0.6 }, ">-0.2");
      tl.add(() => {
        gsap.to(scrollLineRef.current, {
          opacity: 0.4,
          duration: 1,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      gsap.to(scrollRef.current, {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=100",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Watch the video clock and switch phases in sync with the disassembly.
  useEffect(() => {
    if (!phases || phases.length < 2) return;
    let raf = 0;
    const tick = () => {
      const video = videoRef.current;
      if (video && video.duration > 0) {
        const progress = video.currentTime / video.duration;
        let next = 0;
        phases.forEach((phase, i) => {
          if (progress >= phase.at) next = i;
        });
        setPhaseIndex((current) => (current === next ? current : next));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phases]);

  // Animate each new phrase in, spreading the words like the phone opening.
  useEffect(() => {
    if (!phases || !enteredRef.current) return;
    const words = headlineRef.current?.querySelectorAll<HTMLElement>(".hero-word");
    if (!words || words.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const center = (words.length - 1) / 2;
    gsap.fromTo(
      words,
      { clipPath: "inset(100% 0 0 0)", y: 30, x: 0, opacity: 0 },
      {
        clipPath: "inset(0% 0 0 0)",
        y: 0,
        opacity: 1,
        x: (i) => (i - center) * 14 * activeSpread,
        duration: 0.85,
        stagger: 0.07,
        ease: "power3.out",
        overwrite: "auto",
      },
    );
    // Eyebrow number follows the phase; sub, buttons and trust line
    // stay fully visible through every phrase.
    gsap.fromTo(
      eyebrowRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", overwrite: "auto" },
    );
  }, [phaseIndex, phases, activeSpread]);

  const words = activeHeadline.split(" ");

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-[#030303] text-white"
      style={{ background: "radial-gradient(ellipse 90% 70% at 72% 38%, #123a7d 0%, #07142e 45%, #030303 100%)" }}
      aria-label="Hero"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-center"
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />

      <div
        ref={overlayRef}
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.25) 100%)",
        }}
        aria-hidden="true"
      />

      {showHud && (
      <div
        ref={hudRef}
        className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 sm:px-10"
      >
        <Link href="/" aria-label={logoAlt} className="flex items-center gap-3">
          <Image
            src={logoSrc}
            alt={logoAlt}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
            priority
          />
          <span className="font-display text-lg font-extrabold tracking-tight">
            Cariocas<span className="text-luminous"> Infocel</span>
          </span>
        </Link>

        <nav aria-label="Navegação da hero" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-white/80 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      )}



      <div aria-hidden className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/35 md:hidden" />
      <div className="relative z-20 flex h-full flex-col items-start justify-end px-5 pb-32 pt-24 text-left sm:px-10 md:justify-center md:pb-24 md:pt-28 lg:px-16">
        {activeEyebrow && (
          <p
            key={activeEyebrow}
            ref={eyebrowRef}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-luminous/50 bg-black/40 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-luminous backdrop-blur sm:mb-6 sm:px-4 sm:text-xs sm:tracking-[0.18em]"
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            {activeEyebrow}
          </p>
        )}

        <h1
          ref={headlineRef}
          className="max-w-3xl font-display text-[2.5rem] font-extrabold leading-[1.04] tracking-tight min-[430px]:text-[2.8rem] md:text-[clamp(2.8rem,7vw,5.5rem)]"
          style={{ textWrap: "balance" }}
          aria-live="polite"
        >
          {words.map((word, i) => (
            <span
              key={`${phaseIndex}-${word}-${i}`}
              className="hero-word inline-block will-change-[clip-path,transform]"
            >
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </h1>

        <p
          ref={subRef}
          className="mt-4 max-w-xl text-[15px] leading-relaxed sm:mt-6 sm:text-base"
          style={{
            color: "rgba(255,255,255,0.75)",
            textWrap: "balance",
          }}
        >
          {subHeadline}
        </p>

        <div ref={actionsRef} className="mt-7 w-full sm:mt-9 sm:w-auto">
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/loja"
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full border border-white/60 bg-black/25 px-7 font-bold text-white backdrop-blur transition hover:border-luminous hover:text-luminous sm:w-auto sm:bg-transparent sm:backdrop-blur-0"
            >
              Ver acessórios
            </Link>
            <Link
              href="/assistencia"
              className="btn btn-primary w-full px-7 sm:w-auto"
            >
              Assistência técnica
            </Link>
          </div>
          <p className="mt-5 flex items-start gap-2 text-[13px] leading-snug text-white/75 sm:mt-7 sm:items-center sm:text-sm">
            <ShieldCheck className="h-5 w-5 shrink-0 text-luminous" aria-hidden />
            Loja de acessórios · sem vender celular · entrega no Rio
          </p>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 sm:bottom-7 sm:gap-1.5"
        aria-hidden="true"
      >
        <span className="rounded-full border border-white/25 bg-black/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.28em] text-white/85 backdrop-blur">
          Role para baixo
        </span>
        <span ref={scrollLineRef} className="motion-safe:animate-bounce">
          <ChevronDown className="h-6 w-6 text-white" strokeWidth={2.4} />
        </span>
      </div>
    </section>
  );
}
