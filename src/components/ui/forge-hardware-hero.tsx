"use client";

/**
 * Monte seu kit restaurado no padrão original do Forge:
 * splash com a logo, título elegante à esquerda, picker de kits acima do
 * quadro, foto flat lay à direita com itens que levantam enquanto o resto
 * escurece, hover com rótulo e dock embaixo do quadro.
 * Adaptado à Cariocas Infocel: azul da marca, textos em português,
 * acessórios/preços do protótipo e carrinho real do protótipo.
 */
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  Briefcase,
  Cable,
  Check,
  Headphones,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  Plug,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { money, products } from "@/data/products";
import { useCart } from "@/components/cart-context";

const LOGO = "/images/logo-cariocas-infocel.png";
const BOARD = "/images/kit-board.webp";
const SPLASH_KEY = "cariocas-splash-visto";

type BoardItem = {
  slug: string;
  label: string;
  category: string;
  icon: LucideIcon;
  /** [left, top, width, height] em % da foto do quadro */
  spot: [number, number, number, number];
};

const board: BoardItem[] = [
  { slug: "capa-magsafe-transparente", label: "Capa magnética", category: "Capas", icon: ShieldCheck, spot: [13, 11, 15, 48] },
  { slug: "pelicula-vidro-3d", label: "Película de vidro", category: "Películas", icon: Layers, spot: [32, 9, 16, 47] },
  { slug: "carregador-turbo-25w", label: "Carregador turbo", category: "Energia", icon: Zap, spot: [55, 16, 10, 27] },
  { slug: "cabo-trancado-usbc", label: "Cabo USB-C", category: "Cabos", icon: Cable, spot: [67, 13, 22, 34] },
  { slug: "fone-bluetooth-pro", label: "Fone Bluetooth", category: "Áudio", icon: Headphones, spot: [13, 67, 14, 24] },
  { slug: "suporte-mesa-articulado", label: "Suporte de mesa", category: "Suportes", icon: MonitorSmartphone, spot: [32, 60, 16, 34] },
  { slug: "power-bank-10000", label: "Power bank", category: "Energia", icon: BatteryCharging, spot: [52, 57, 25, 29] },
  { slug: "adaptador-usbc-p2", label: "Adaptador P2", category: "Adaptadores", icon: Plug, spot: [79, 56, 11, 19] },
];

type Kit = {
  id: string;
  name: string;
  icon: LucideIcon;
  title: [string, string, string];
  sub: string;
  slugs: string[];
};

const kits: Kit[] = [
  {
    id: "protecao",
    name: "Proteção completa",
    icon: ShieldCheck,
    title: ["Monte seu kit", "do seu jeito,", "sem prejuízo."],
    sub: "Capa magnética e película de vidro: o kit que protege seu celular antes do prejuízo acontecer.",
    slugs: ["capa-magsafe-transparente", "pelicula-vidro-3d"],
  },
  {
    id: "energia",
    name: "Energia pra rua",
    icon: Zap,
    title: ["Bateria acabando?", "Nunca", "mais."],
    sub: "Carregador turbo, power bank e cabo trançado pra você não ficar na mão fora de casa.",
    slugs: ["carregador-turbo-25w", "power-bank-10000", "cabo-trancado-usbc"],
  },
  {
    id: "som",
    name: "Som todo dia",
    icon: Headphones,
    title: ["Som limpo,", "sem fio", "enrolado."],
    sub: "Fone Bluetooth pro dia a dia e adaptador pra continuar usando o fone que você já tem.",
    slugs: ["fone-bluetooth-pro", "adaptador-usbc-p2"],
  },
  {
    id: "trabalho",
    name: "Setup de trabalho",
    icon: Briefcase,
    title: ["Sua mesa,", "no ângulo", "certo."],
    sub: "Suporte articulado, cabo reforçado e carga rápida pra chamada, vídeo e trabalho.",
    slugs: ["suporte-mesa-articulado", "cabo-trancado-usbc", "carregador-turbo-25w"],
  },
  {
    id: "completo",
    name: "Kit completo",
    icon: LayoutGrid,
    title: ["Tudo pro seu", "celular, num", "kit só."],
    sub: "Proteção, energia, som e suporte: os acessórios essenciais da Cariocas Infocel juntos.",
    slugs: board.map((b) => b.slug),
  },
];

/** Estado inicial: nenhum kit selecionado, o cliente escolhe. */
const NEUTRAL = {
  title: ["Monte seu kit", "do seu jeito:", "escolha um."] as [string, string, string],
  sub: "Veja os kits acima do quadro ou toque direto nos acessórios que você quer. Quem escolhe é você.",
};

const priceOf = (slug: string) => products.find((p) => p.slug === slug)?.price ?? 0;
const itemOf = (slug: string) => board.find((b) => b.slug === slug);

export default function ForgeHardwareHero() {
  const reduce = useReducedMotion();
  const { add, count } = useCart();
  const [kitId, setKitId] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [splash, setSplash] = useState(false);
  const splashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const entered = useInView(sectionRef, { once: true, amount: 0.18 });
  const boardRef = useRef<HTMLDivElement>(null);
  const lampFrame = useRef(0);
  const lamp = useRef({ x: 22, y: 12 });

  const kit = kitId ? kits.find((k) => k.id === kitId) ?? null : null;
  const preview = previewId ? kits.find((k) => k.id === previewId) : null;
  const shown = preview ? preview.slugs : selected;
  const total = useMemo(() => selected.reduce((a, s) => a + priceOf(s), 0), [selected]);
  const customised = kit ? selected.length !== kit.slugs.length || selected.some((s) => !kit.slugs.includes(s)) : selected.length > 0;
  const title = kit ? kit.title : NEUTRAL.title;
  const sub = kit ? kit.sub : NEUTRAL.sub;

  const closeSplash = useCallback(() => {
    setSplash(false);
    try {
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {}
    if (splashTimer.current) clearTimeout(splashTimer.current);
  }, []);

  useEffect(() => {
    if (reduce) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SPLASH_KEY) === "1";
    } catch {}
    if (seen) return;
    setSplash(true);
    splashTimer.current = setTimeout(closeSplash, 1700);
    const onKey = () => closeSplash();
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      if (splashTimer.current) clearTimeout(splashTimer.current);
    };
  }, [reduce, closeSplash]);

  const pickKit = (k: Kit) => {
    setKitId(k.id);
    setSelected(k.slugs);
    setPreviewId(null);
    setAdded(false);
  };

  const toggleItem = (slug: string) => {
    setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
    setAdded(false);
  };

  // Lâmpada do board original: segue o ponteiro via CSS vars, uma vez por frame,
  // sem re-renderizar o React; a sombra de cada item cai para longe da luz.
  const moveLamp = (x: number, y: number) => {
    lamp.current = { x, y };
    if (lampFrame.current) return;
    lampFrame.current = requestAnimationFrame(() => {
      lampFrame.current = 0;
      boardRef.current?.style.setProperty("--lx", String(lamp.current.x));
      boardRef.current?.style.setProperty("--ly", String(lamp.current.y));
    });
  };

  const handleBoardPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    moveLamp(((event.clientX - rect.left) / rect.width) * 100, ((event.clientY - rect.top) / rect.height) * 100);
  };

  useEffect(() => () => cancelAnimationFrame(lampFrame.current), []);

  const addKitToCart = () => {
    if (!selected.length) return;
    selected.forEach((slug) => add(slug));
    setAdded(true);
  };

  return (
    <section
      ref={sectionRef}
      id="monte-seu-kit"
      aria-label="Monte seu kit de acessórios Cariocas Infocel"
      // Base grafite #141414 nas bordas para junções rentes; a luz azul
      // ambiente vive só no miolo da seção, sem virar faixa de transição.
      className="relative scroll-mt-28 overflow-hidden bg-[#141414] text-white lg:flex lg:h-[100svh] lg:max-h-[100svh] lg:items-center"
    >
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: reduce || entered ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(720px 420px at 78% 18%, rgb(23 105 255 / .20), transparent 68%), radial-gradient(560px 380px at 8% 82%, rgb(57 139 255 / .12), transparent 70%), linear-gradient(to bottom, #141414 0%, transparent 18%, transparent 82%, #141414 100%)",
        }}
      />
      <AnimatePresence>
        {splash && (
          <motion.button
            type="button"
            onClick={closeSplash}
            aria-label="Pular abertura"
            className="fixed inset-0 z-[70] grid cursor-pointer place-items-center bg-ink"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
          >
            <motion.span
              className="flex flex-col items-center gap-5"
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
            >
              <Image
                src={LOGO}
                alt="Logo Cariocas Infocel"
                width={150}
                height={150}
                priority
                className="h-36 w-36 rounded-full object-cover ring-2 ring-luminous/60 sm:h-44 sm:w-44"
              />
              <span className="text-xs font-extrabold uppercase tracking-[0.3em] text-white">
                Acessórios · Assistência técnica
              </span>
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={reduce || entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
        transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto grid w-[92%] max-w-[1320px] items-center gap-12 pb-16 pt-12 sm:pt-14 lg:grid-cols-[minmax(320px,0.82fr)_1.18fr] lg:gap-12 lg:py-8 xl:gap-14"
      >
        {/* Coluna esquerda: copy no padrão original do Forge, em escala elegante */}
        <div className="relative max-w-[520px]">
          <motion.p
            initial={false}
            animate={reduce || entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.22em] text-white"
          >
            <span aria-hidden className="h-px w-7 bg-brand" />
            Acessórios pra valer
          </motion.p>

          <h2 className="mt-6 font-display text-[clamp(2.5rem,3.8vw,4rem)] lg:mt-5 font-extrabold leading-[1.02] tracking-tight">
            <span className="sr-only">{title.join(" ")}</span>
            {title.map((line, i) => (
              <span key={i} aria-hidden className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${kit?.id ?? "neutro"}-${line}`}
                    initial={reduce ? false : { y: "108%" }}
                    animate={{ y: reduce || entered ? "0%" : "108%" }}
                    exit={reduce ? undefined : { y: "-108%" }}
                    transition={{ delay: 0.12 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`block text-white`}
                  >
                    {line}
                  </motion.span>
                </AnimatePresence>
              </span>
            ))}
          </h2>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={kit?.id ?? "neutro"}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={reduce || entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ delay: 0.55, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-[27rem] text-base leading-relaxed text-white sm:text-[17px] lg:mt-5"
            >
              {sub}
            </motion.p>
          </AnimatePresence>

          <motion.div
            initial={false}
            animate={reduce || entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ delay: 0.68, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3 lg:mt-7"
          >
            <Link
              href="/loja"
              className="group inline-flex h-[52px] items-center gap-2.5 rounded-2xl bg-brand px-6 text-[15px] font-bold text-white shadow-[0_14px_34px_-12px_rgb(23_105_255/.8)] transition hover:-translate-y-0.5 hover:bg-luminous"
            >
              Ver acessórios
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              href="/assistencia"
              className="inline-flex h-[52px] items-center rounded-2xl border border-white/45 px-6 text-[15px] font-semibold text-white transition hover:border-white hover:bg-white hover:text-ink"
            >
              Assistência técnica
            </Link>
          </motion.div>

          <motion.ul
            initial={false}
            animate={reduce || entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold text-white lg:mt-7"
          >
            <li className="inline-flex items-center gap-2">
              <BadgeCheck className="h-4.5 w-4.5 text-brand" aria-hidden /> Só acessórios, sem vender celular
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4.5 w-4.5 text-brand" aria-hidden /> Compra transparente
            </li>
            <li className="inline-flex items-center gap-2">
              <Wrench className="h-4.5 w-4.5 text-brand" aria-hidden /> Assistência presencial
            </li>
          </motion.ul>
        </div>

        {/* Coluna direita: picker + quadro + dock */}
        <div className="min-w-0">
          <motion.div
            initial={false}
            animate={reduce || entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex flex-col gap-2.5"
          >
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-white">
              O que você está montando?
            </p>
            <div
              role="radiogroup"
              aria-label="Escolha um kit"
              onMouseLeave={() => setPreviewId(null)}
              className="flex flex-wrap gap-1 rounded-[14px] border border-white/10 bg-[#1D1C1B] p-1"
            >
              {kits.map((k) => {
                const active = kitId === k.id;
                const Icon = k.icon;
                const usesFocused = focused !== null && k.slugs.includes(focused);
                return (
                  <button
                    key={k.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => pickKit(k)}
                    onMouseEnter={() => setPreviewId(active ? null : k.id)}
                    style={{ fontSize: 12 }}
                    className={`relative flex h-11 min-w-0 flex-1 basis-[calc(50%-2px)] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] px-1.5 text-[12px] font-semibold transition-colors duration-300 sm:basis-[calc(33.333%-4px)] xl:basis-[calc(20%-4px)] xl:gap-1.5 xl:px-1 xl:text-[11.5px] ${
                      active ? "text-white" : "text-white hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="kit-picker-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-[10px] bg-brand"
                      />
                    )}
                    <Icon className="relative h-3.5 w-3.5 shrink-0 xl:h-3 xl:w-3" strokeWidth={1.9} aria-hidden />
                    <span className="relative">{k.name}</span>
                    {usesFocused && (
                      <span
                        aria-hidden
                        className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${active ? "bg-white" : "bg-luminous"}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Quadro flat lay com régua, como o board original: surge
              desfocado e entra em foco quando a seção aparece na tela. */}
          <motion.div
            initial={false}
            animate={
              reduce || entered
                ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                : { opacity: 0.01, scale: 1.06, filter: "blur(14px)" }
            }
            transition={{ delay: 0.2, duration: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[22px] border border-white/10 bg-[#1D1C1B] p-2 pl-7 pt-7 shadow-[0_35px_90px_rgb(0_0_0/.55)] sm:p-2.5 sm:pl-8 sm:pt-8"
          >
            <div aria-hidden className="absolute left-8 right-2.5 top-2 flex justify-between text-[9px] font-bold text-white sm:left-[42px]">
              {Array.from({ length: 11 }, (_, i) => (
                <span key={i}>{i}</span>
              ))}
            </div>
            <div aria-hidden className="absolute bottom-2.5 left-2.5 top-8 flex w-4 flex-col justify-between text-[9px] font-bold text-white sm:top-[42px]">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i}>{i}</span>
              ))}
            </div>

            <div
              ref={boardRef}
              onPointerMove={handleBoardPointer}
              onPointerLeave={() => moveLamp(22, 12)}
              style={{ "--lx": 22, "--ly": 12 } as React.CSSProperties}
              className="relative aspect-[2288/1088] w-full overflow-hidden rounded-[14px] bg-black"
              role="group"
              aria-label="Acessórios do kit: toque para incluir ou tirar do kit"
            >
              <Image
                src={BOARD}
                alt="Bancada escura vista de cima com capa, película, carregador, cabo, fone, suporte, power bank e adaptador"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              {/* Antes de clicar num kit, tudo aparece em luz cheia; só depois do clique o resto cai na sombra */}
              <motion.div
                aria-hidden
                initial={false}
                animate={{ opacity: kitId && shown.length ? 0.72 : 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#05070C]"
              />
              {/* Luz da lâmpada seguindo o mouse sobre o quadro */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-[6]"
                style={{
                  background:
                    "radial-gradient(circle at calc(var(--lx) * 1%) calc(var(--ly) * 1%), rgb(57 139 255 / .34), rgb(23 105 255 / .12) 28%, transparent 58%)",
                }}
              />
              <AnimatePresence initial={false}>
                {!reduce && (
                  <motion.div
                    key={previewId ?? kitId ?? "nenhum"}
                    aria-hidden
                    initial={{ x: "-60%", opacity: 0.9 }}
                    animate={{ x: "170%", opacity: 0 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-y-0 left-0 z-[24] w-1/2 bg-gradient-to-r from-transparent via-luminous/15 to-transparent"
                  />
                )}
              </AnimatePresence>

              {board.map((item, index) => {
                const inKit = shown.includes(item.slug);
                const active = focused === item.slug;
                const [left, top, width, height] = item.spot;
                const order = shown.indexOf(item.slug);
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => toggleItem(item.slug)}
                    onMouseEnter={() => setFocused(item.slug)}
                    onMouseLeave={() => setFocused(null)}
                    onFocus={() => setFocused(item.slug)}
                    onBlur={() => setFocused(null)}
                    aria-pressed={selected.includes(item.slug)}
                    aria-label={`${item.label}, ${money(priceOf(item.slug))} demonstrativo${selected.includes(item.slug) ? ", no kit" : ", fora do kit"}`}
                    className="absolute cursor-pointer rounded-[10px] outline-offset-4 transition-transform duration-150 active:scale-[0.97]"
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      width: `${width}%`,
                      height: `${height}%`,
                      zIndex: active ? 40 : 11 + index,
                    }}
                  >
                    {/* Recorte da própria foto sobre o item: levanta do quadro em luz cheia */}
                    <motion.span
                      aria-hidden
                      initial={false}
                      animate={
                        reduce
                          ? { opacity: inKit || active ? 1 : 0 }
                          : {
                              opacity: inKit || active ? 1 : 0,
                              y: active ? -9 : inKit ? -6 : 0,
                              scale: active ? 1.035 : inKit ? 1.018 : 1,
                            }
                      }
                      transition={{
                        opacity: { duration: 0.35, delay: inKit && !reduce ? Math.max(order, 0) * 0.09 : 0 },
                        default: { type: "spring", stiffness: 260, damping: 24, mass: 0.7, delay: inKit && !reduce ? Math.max(order, 0) * 0.09 : 0 },
                      }}
                      className="absolute inset-0 rounded-[10px] bg-cover bg-no-repeat"
                      style={{
                        "--tx": left + width / 2,
                        "--ty": top + height / 2,
                        backgroundImage: `url(${BOARD})`,
                        backgroundSize: `${10000 / width}% ${10000 / height}%`,
                        backgroundPosition: `${(left / (100 - width)) * 100}% ${(top / (100 - height)) * 100}%`,
                        filter: inKit
                          ? "drop-shadow(calc((var(--tx) - var(--lx)) * .3px) calc((var(--ty) - var(--ly)) * .3px + 6px) 10px rgb(0 0 0 / .8)) brightness(1.14) saturate(1.06)"
                          : "brightness(.95)",
                        boxShadow: active ? "0 0 0 2px rgb(57 139 255 / .85), 0 0 42px rgb(23 105 255 / .55)" : undefined,
                      } as React.CSSProperties}
                    />
                    <AnimatePresence>
                      {active && (
                        <motion.span
                          initial={{ opacity: 0, y: top < 14 ? -4 : 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className={`pointer-events-none absolute left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#141414]/90 py-1.5 pl-1.5 pr-3 shadow-xl backdrop-blur ${
                            top < 14 ? "top-[calc(100%+8px)]" : "bottom-[calc(100%+8px)]"
                          }`}
                        >
                          <span
                            className={`grid h-5 w-5 place-items-center rounded-full ${
                              selected.includes(item.slug) ? "bg-brand text-white" : "bg-white/15 text-white"
                            }`}
                          >
                            {selected.includes(item.slug) ? (
                              <Check className="h-3 w-3" strokeWidth={3} />
                            ) : (
                              <Plus className="h-3 w-3" strokeWidth={3} />
                            )}
                          </span>
                          <span className="text-[12.5px] font-bold text-white">{item.label}</span>
                          <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-white">
                            {selected.includes(item.slug) ? "No kit" : item.category} · {money(priceOf(item.slug))}
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}

              <span className="pointer-events-none absolute bottom-3 left-3 z-[60] hidden items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur sm:inline-flex">
                Toque num acessório para adicionar ou remover
              </span>
              {preview && (
                <span className="pointer-events-none absolute right-3 top-3 z-[60] rounded-full bg-brand px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                  Prévia · {preview.name} · {preview.slugs.length} itens
                </span>
              )}
            </div>
          </motion.div>

          {/* Dock do kit, embaixo do quadro como o original */}
          <motion.div
            initial={false}
            animate={reduce || entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ delay: 0.85, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex flex-col gap-4 rounded-[20px] lg:mt-3 border border-white/10 bg-[#1D1C1B] p-3 sm:flex-row sm:items-center sm:gap-5 sm:pl-5"
          >
            <div className="min-w-0 shrink-0" aria-live="polite">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white">Seu kit</p>
              <p className="mt-1 flex items-center text-[15px] font-bold text-white">
                <span className="relative inline-flex h-[1.25em] overflow-hidden tabular-nums">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={selected.length}
                      initial={reduce ? false : { y: "100%" }}
                      animate={{ y: "0%" }}
                      exit={reduce ? undefined : { y: "-100%" }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="block"
                    >
                      {selected.length}
                    </motion.span>
                  </AnimatePresence>
                </span>
                &nbsp;{selected.length === 1 ? "item" : "itens"}&nbsp;·&nbsp;
                <span className="truncate font-normal text-white">
                  {kit ? (customised ? "Personalizado" : kit.name) : selected.length ? "Personalizado" : "Nenhum kit escolhido"}
                </span>
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                {selected.length ? `${money(total)} demonstrativo` : "Toque nos itens do quadro"}
              </p>
            </div>

            <ul className="flex min-h-11 min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]">
              <AnimatePresence initial={false} mode="popLayout">
                {selected.map((slug) => {
                  const item = itemOf(slug);
                  if (!item) return null;
                  const Icon = item.icon;
                  return (
                    <motion.li
                      key={slug}
                      layout
                      initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduce ? undefined : { opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(slug)}
                        aria-label={`Tirar ${item.label} do kit`}
                        title={item.label}
                        className="group relative grid h-9 w-9 cursor-pointer place-items-center rounded-[10px] bg-white/[0.06] text-white transition-colors hover:bg-white/[0.12]"
                      >
                        <Icon className="h-5 w-5" aria-hidden />
                        <span className="absolute -right-1 -top-1 grid h-4 w-4 scale-0 place-items-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:scale-100 group-focus-visible:scale-100">
                          <X className="h-2.5 w-2.5" strokeWidth={3} aria-hidden />
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
              {selected.length === 0 && (
                <li className="text-[13px] text-white">Toque nos acessórios do quadro pra montar o kit.</li>
              )}
            </ul>

            <div className="flex shrink-0 items-center gap-2">
              {kit && customised && (
                <button
                  type="button"
                  onClick={() => pickKit(kit)}
                  aria-label={`Voltar ao kit ${kit.name}`}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl text-white transition-colors hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden />
                </button>
              )}
              {added ? (
                <Link
                  href="/carrinho"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-luminous sm:flex-none"
                >
                  <Check className="h-4 w-4" aria-hidden /> No carrinho ({count}) · ver
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={addKitToCart}
                  disabled={!selected.length}
                  className="group inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgb(23_105_255/.8)] transition-colors hover:bg-luminous disabled:pointer-events-none disabled:opacity-40 sm:flex-none"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden />
                  Adicionar {selected.length} {selected.length === 1 ? "item" : "itens"} ao carrinho
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
