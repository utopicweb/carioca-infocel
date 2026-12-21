"use client";

/**
 * Hero interativa adaptada do componente Forge para a Cariocas Infocel:
 * splash com a logo PNG, luz azul sobre fundo escuro, picker de kits,
 * board onde os acessórios do kit levantam (os demais escurecem) e dock
 * que adiciona o kit de verdade ao carrinho existente.
 * Loja de acessórios + assistência técnica — não vende celular.
 */
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BatteryCharging,
  Cable,
  Check,
  Headphones,
  Layers,
  MonitorSmartphone,
  PackageCheck,
  Plug,
  ShieldCheck,
  ShoppingCart,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { money, products } from "@/data/products";
import { useCart } from "@/components/cart-context";

const LOGO = "/images/logo-cariocas-infocel.png";
const SPLASH_KEY = "cariocas-splash-visto";

type BoardItem = { slug: string; label: string; icon: LucideIcon; spot: [number, number, number, number] };
const board: BoardItem[] = [
  { slug: "capa-magsafe-transparente", label: "Capa magnética", icon: ShieldCheck, spot: [13, 11, 15, 48] },
  { slug: "pelicula-vidro-3d", label: "Película de vidro", icon: Layers, spot: [32, 9, 16, 47] },
  { slug: "carregador-turbo-25w", label: "Carregador turbo", icon: Zap, spot: [55, 16, 10, 27] },
  { slug: "power-bank-10000", label: "Power bank", icon: BatteryCharging, spot: [52, 57, 25, 29] },
  { slug: "fone-bluetooth-pro", label: "Fone Bluetooth", icon: Headphones, spot: [13, 67, 14, 24] },
  { slug: "cabo-trancado-usbc", label: "Cabo USB-C", icon: Cable, spot: [67, 13, 22, 34] },
  { slug: "adaptador-usbc-p2", label: "Adaptador P2", icon: Plug, spot: [79, 56, 11, 19] },
  { slug: "suporte-mesa-articulado", label: "Suporte de mesa", icon: MonitorSmartphone, spot: [32, 60, 16, 34] },
];

type Kit = { id: string; name: string; headline: string; sub: string; slugs: string[] };
const kits: Kit[] = [
  {
    id: "protecao",
    name: "Proteção completa",
    headline: "Seu celular protegido de verdade.",
    sub: "Capa magnética e película de vidro: o kit que evita o prejuízo antes dele acontecer.",
    slugs: ["capa-magsafe-transparente", "pelicula-vidro-3d"],
  },
  {
    id: "energia",
    name: "Energia pra rua",
    headline: "Bateria acabando? Nunca mais.",
    sub: "Carregador turbo, power bank e cabo trançado pra você não ficar na mão fora de casa.",
    slugs: ["carregador-turbo-25w", "power-bank-10000", "cabo-trancado-usbc"],
  },
  {
    id: "som",
    name: "Som todo dia",
    headline: "Som limpo, sem fio enrolado.",
    sub: "Fone Bluetooth pro dia a dia e adaptador pra continuar usando o fone que você já tem.",
    slugs: ["fone-bluetooth-pro", "adaptador-usbc-p2"],
  },
  {
    id: "trabalho",
    name: "Setup de trabalho",
    headline: "Sua mesa, no ângulo certo.",
    sub: "Suporte articulado, cabo reforçado e carga rápida pra chamada, vídeo e trabalho.",
    slugs: ["suporte-mesa-articulado", "cabo-trancado-usbc", "carregador-turbo-25w"],
  },
  {
    id: "completo",
    name: "Kit completo",
    headline: "Tudo pro seu celular, num kit só.",
    sub: "Proteção, energia, som e suporte: os acessórios essenciais da Cariocas Infocel juntos.",
    slugs: board.map((b) => b.slug),
  },
];

const priceOf = (slug: string) => products.find((p) => p.slug === slug)?.price ?? 0;

export default function ForgeHardwareHero() {
  const reduce = useReducedMotion();
  const { add, count } = useCart();
  const [kitId, setKitId] = useState(kits[0].id);
  const [selected, setSelected] = useState<string[]>(kits[0].slugs);
  const [added, setAdded] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [splash, setSplash] = useState(false);
  const splashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const kit = kits.find((k) => k.id === kitId) ?? kits[0];
  const total = useMemo(() => selected.reduce((a, s) => a + priceOf(s), 0), [selected]);

  const closeSplash = useCallback(() => {
    setSplash(false);
    try {
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {}
    if (splashTimer.current) clearTimeout(splashTimer.current);
  }, []);

  // Splash só no cliente, uma vez por sessão, nunca com reduced-motion.
  // Sem JS ele nem aparece, então não trava a página.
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
    setAdded(false);
  };

  const toggleItem = (slug: string) => {
    setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
    setAdded(false);
  };

  const addKitToCart = () => {
    if (!selected.length) return;
    selected.forEach((slug) => add(slug));
    setAdded(true);
  };

  return (
    <section
      id="hero-forge"
      aria-label="Monte seu kit de acessórios Cariocas Infocel"
      className="relative overflow-hidden bg-ink text-white"
    >
      {/* luz azul de fundo */}
      <div className="hero-glow absolute inset-0" aria-hidden />
      <div className="hero-grid absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(23 105 255 / .55), transparent)" }}
        aria-hidden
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
              <span className="text-xs font-extrabold uppercase tracking-[0.3em] text-luminous">
                Acessórios · Assistência técnica
              </span>
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>


      <div className="pointer-events-none absolute right-10 top-24 z-20 hidden lg:block" aria-hidden="true">
        <div className="floaty glass-widget flex items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/80 text-white"><PackageCheck className="h-5 w-5" /></span>
          <span className="text-sm font-bold leading-tight">Kit completo<span className="block text-xs font-semibold text-white/65">Monte do seu jeito</span></span>
        </div>
      </div>

      <div className="ds-container relative z-10 pb-16 pt-32 sm:pt-36 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-3 rounded-full border border-luminous/40 bg-black/50 py-1.5 pl-1.5 pr-4 text-xs font-extrabold uppercase tracking-widest text-luminous backdrop-blur">
              <Image
                src={LOGO}
                alt=""
                width={150}
                height={150}
                className="h-7 w-7 rounded-full object-cover"
              />
              Cariocas Infocel · monte seu kit
            </p>

            <div aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={kit.id}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1 className="ds-hero-h1 mt-6">{kit.headline}</h1>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{kit.sub}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Escolha um kit">
              {kits.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => pickKit(k)}
                  aria-pressed={kitId === k.id}
                  className={`rounded-full border px-4 py-2.5 text-sm font-bold transition ${
                    kitId === k.id
                      ? "border-brand bg-brand text-white shadow-[0_8px_32px_rgb(23_105_255/.35)]"
                      : "border-white/25 bg-white/5 text-white/85 backdrop-blur hover:border-luminous hover:text-white"
                  }`}
                >
                  {k.name}
                </button>
              ))}
            </div>

            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-luminous" /> Só acessórios, sem vender celular
              </span>
              <Link href="/assistencia" className="inline-flex items-center gap-2 font-bold text-luminous hover:text-white">
                <Wrench className="h-5 w-5" /> Precisa de assistência técnica?
              </Link>
            </p>
          </div>

          {/* board / bancada de acessórios em foto flat lay */}
          <div>
            <div
              className="relative overflow-hidden rounded-special border border-white/10 shadow-[0_24px_70px_rgb(0_0_0/.45)]"
              role="group"
              aria-label="Acessórios do kit: toque para incluir ou tirar do kit"
            >
              <div className="relative aspect-[2288/1088] w-full">
                <Image
                  src="/images/kit-board.webp"
                  alt="Bancada escura vista de cima com capa, película, carregador, cabo, fone, suporte, power bank e adaptador"
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover"
                />
                <div
                  className={`pointer-events-none absolute inset-0 z-[5] bg-black transition-opacity duration-300 ${focused ? "opacity-55" : "opacity-0"}`}
                  aria-hidden
                />
                <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-bold text-white/90 backdrop-blur sm:text-xs">
                  Toque num acessório para adicionar ou remover
                </span>
                {board.map((item) => {
                  const on = selected.includes(item.slug);
                  const isFocused = focused === item.slug;
                  const [left, top, width, height] = item.spot;
                  return (
                    <motion.button
                      key={item.slug}
                      type="button"
                      onClick={() => { toggleItem(item.slug); setFocused(item.slug); }}
                      onMouseEnter={() => setFocused(item.slug)}
                      onMouseLeave={() => setFocused(null)}
                      onFocus={() => setFocused(item.slug)}
                      onBlur={() => setFocused(null)}
                      aria-pressed={on}
                      aria-label={`${item.label}, ${money(priceOf(item.slug))} demonstrativo${on ? ", no kit" : ", fora do kit"}`}
                      title={`${item.label} · ${money(priceOf(item.slug))}`}
                      animate={reduce ? { opacity: 1 } : { scale: isFocused ? 1.06 : on ? 1.02 : 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className={`absolute rounded-2xl border-2 transition-all duration-300 ${
                        isFocused
                          ? "z-20 border-luminous bg-brand/10 shadow-[0_0_0_2px_rgb(57_139_255/.8),0_0_45px_rgb(23_105_255/.65)] brightness-125"
                          : on
                            ? "z-10 border-luminous bg-brand/15 shadow-[0_0_0_1px_rgb(57_139_255/.6),0_14px_36px_rgb(23_105_255/.35)]"
                            : "border-transparent bg-black/35 hover:border-white/40"
                      }`}
                      style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                    >
                      {on && (
                        <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-brand text-white shadow">
                          <Check className="h-4 w-4" />
                        </span>
                      )}
                      <span
                        className={`pointer-events-none absolute -bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-3 py-1 text-[11px] font-extrabold text-white shadow-lg transition-all duration-300 sm:text-xs ${
                          isFocused ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                        }`}
                      >
                        {item.label} · {money(priceOf(item.slug))}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* dock do kit */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-special border border-white/10 bg-black/60 px-5 py-4 backdrop-blur">
              <div aria-live="polite">
                <strong className="font-display text-lg">
                  {selected.length} {selected.length === 1 ? "item" : "itens"} no kit
                </strong>
                <span className="block text-sm text-white/65">
                  {selected.length ? `${money(total)} · valores demonstrativos` : "Escolha um kit ou toque nos acessórios"}
                </span>
              </div>
              {added ? (
                <Link href="/carrinho" className="btn btn-primary">
                  <Check className="h-5 w-5" /> No carrinho ({count}) · ver
                </Link>
              ) : (
                <button type="button" onClick={addKitToCart} disabled={!selected.length} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-40">
                  <ShoppingCart className="h-5 w-5" /> Adicionar kit ao carrinho
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
