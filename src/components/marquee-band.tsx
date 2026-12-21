import { Sparkle } from "lucide-react";

/**
 * Faixa marquee infinita azul/branca, logo abaixo da seção monte seu kit
 * e rente a Nossos serviços, sem animação de transição entre seções.
 * Loop suave via CSS (translateX -50% sobre duas cópias idênticas),
 * pausa no hover e fica parada em prefers-reduced-motion.
 */
const ITEMS = [
  "Acessórios para celular",
  "Assistência técnica",
  "Troca de tela",
  "Monte seu kit",
  "Entrega no Rio",
];

// Repete o conjunto para a faixa preencher telas largas sem buraco no loop.
const GROUP = [...ITEMS, ...ITEMS, ...ITEMS];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {GROUP.map((item, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-sm font-bold tracking-[0.18em] text-white uppercase sm:text-base">
            {item}
          </span>
          <Sparkle aria-hidden className="h-4 w-4 shrink-0 text-white/70" fill="currentColor" />
        </span>
      ))}
    </div>
  );
}

export default function MarqueeBand() {
  return (
    <div
      role="marquee"
      aria-label={ITEMS.join(" · ")}
      className="marquee-band overflow-hidden bg-brand py-3.5 select-none"
    >
      <div className="marquee-track flex w-max">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
