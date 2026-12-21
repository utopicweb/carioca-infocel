"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ChevronRight, ShieldCheck, Sparkles, Wrench } from "lucide-react";

const TOTAL = 80;
const phases = [
  ["01 · Tecnologia em movimento", "Tudo pro seu celular sai daqui.", "Role a página: o aparelho surge e a Cariocas Infocel aparece com ele."],
  ["02 · A gente vende acessório", "Capas, fone, carregador e cabo.", "Os periféricos saem de trás do telefone. Loja de acessórios, sem vender celular."],
  ["03 · E também cuida dele", "Os acessórios somem. Fica o aparelho.", "Quando o problema é por dentro, a conversa muda pra assistência técnica."],
  ["04 · Assistência técnica", "Ele abre, peça por peça.", "Diagnóstico claro e atendimento presencial na unidade que você escolher."],
  ["05 · Pronto de novo", "Montado. Protegido. Seu.", "Acessório pra equipar, assistência pra consertar. Tecnologia em movimento."],
] as const;

export default function HeroFrames() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(TOTAL).fill(null));
  const frameRef = useRef(0);
  const [phase, setPhase] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const canvas = canvasRef.current!, section = sectionRef.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0, current = mq.matches ? 31 : 0, target = current, drawn = -1, w = 0, h = 0;

    const draw = (idx: number) => {
      // nearest loaded frame at or before idx, else first loaded after
      let img = imagesRef.current[idx];
      if (!img) for (let i = idx - 1; i >= 0 && !img; i--) img = imagesRef.current[i];
      if (!img) for (let i = idx + 1; i < TOTAL && !img; i++) img = imagesRef.current[i];
      if (!img || !w) return;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      drawn = idx;
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawn = -1; draw(Math.round(current));
    };
    const onScroll = () => {
      if (mq.matches) return;
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1)));
      target = p * (TOTAL - 1);
      setPhase(Math.min(phases.length - 1, Math.floor(p * phases.length)));
    };
    const tick = () => {
      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.01) current = target;
      const idx = Math.round(current);
      if (idx !== drawn) { frameRef.current = idx; draw(idx); }
      raf = requestAnimationFrame(tick);
    };

    // frames extraídos do vídeo (ffmpeg, 8fps, WebP) empacotados em JSON leve
    let count = 0, cancelled = false;
    fetch("/media/frames.json").then((r) => r.json()).then((data: { frames: string[] }) => {
      if (cancelled) return;
      const order = mq.matches ? [31] : [0, 1, 2, 3, ...Array.from({ length: TOTAL }, (_, i) => i).filter((i) => i > 3)];
      order.forEach((i) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => { imagesRef.current[i] = img; count++; setLoaded(count); draw(Math.round(current)); };
        img.src = `data:image/webp;base64,${data.frames[i]}`;
      });
    }).catch(() => {});

    resize(); onScroll(); raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelled = true; cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("scroll", onScroll); };
  }, []);

  const assist = phase >= 3;
  return (
    <section id="hero" ref={sectionRef} className="relative bg-black text-white" style={{ height: reduced ? "100svh" : "420vh" }} aria-label="Campanha Cariocas Infocel controlada pela rolagem">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="hero-glow absolute inset-0" aria-hidden />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" role="img"
          aria-label="Sequência em imagens: smartphone sai de um portal azul, acessórios surgem ao redor, somem atrás do aparelho, que se desmonta e se monta de novo" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 to-transparent" aria-hidden />
        <div className="ds-container relative z-10 flex h-full items-end pb-28 pt-28 lg:items-center lg:pb-0">
          <div className="max-w-2xl" aria-live="polite">
            <p className="mb-5 inline-flex items-center gap-2 rounded-button border border-luminous/40 bg-black/50 px-4 py-2 text-xs font-extrabold uppercase text-luminous backdrop-blur">
              <Sparkles className="h-4 w-4" /> {phases[reduced ? 1 : phase][0]}
            </p>
            <h1 className="ds-hero-h1 drop-shadow-lg">{phases[reduced ? 1 : phase][1]}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{phases[reduced ? 1 : phase][2]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/loja" className={`btn ${assist ? "btn-secondary text-white" : "btn-primary"}`}>Ver acessórios <ChevronRight className="h-5 w-5" /></Link>
              <Link href="/assistencia" className={`btn ${assist ? "btn-primary" : "btn-secondary text-white"}`}><Wrench className="h-5 w-5" /> Assistência técnica</Link>
            </div>
            <p className="mt-7 hidden items-center gap-2 text-sm text-white/70 md:flex">
              <ShieldCheck className="h-5 w-5 text-luminous" /> Loja de acessórios · sem vender celular · entrega no Rio
            </p>
          </div>
        </div>
        {!reduced && (
          <a href="#vitrine" className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-button border border-white/25 bg-black/60 px-4 py-2 text-sm font-bold backdrop-blur hover:border-luminous">
            Role ou pule a introdução <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        )}
        <div className="absolute bottom-7 right-6 z-20 hidden gap-2 md:flex" aria-hidden>
          {phases.map((_, i) => <span key={i} className={`h-1.5 rounded-button transition-all ${phase === i ? "w-10 bg-luminous" : "w-4 bg-white/30"}`} />)}
        </div>
        {loaded < TOTAL && !reduced && <span className="sr-only">Carregando sequência: {loaded} de {TOTAL} imagens</span>}
      </div>
    </section>
  );
}
