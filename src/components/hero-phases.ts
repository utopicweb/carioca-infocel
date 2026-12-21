import type { HeroPhase } from "./Hero";

// Tempos calibrados nos frames reais do vídeo (11s com freeze final de 1s):
// fechado na mesa -> abre ~1–2,5s -> desmontado visível ~3–6,5s ->
// fecha ~7–8,5s -> inteiro sobre a mesa ~9s. "E entrega pronto." só
// entra com o aparelho já fechado (0.88 = ~9,7s, dentro do freeze).
export const disassemblyPhases: HeroPhase[] = [
  { at: 0, text: "A gente abre.", spread: 0, eyebrow: "01 · Assistência técnica" },
  { at: 0.3, text: "Diagnóstico na tua frente.", spread: 1, eyebrow: "02 · Assistência técnica" },
  { at: 0.64, text: "Ele fecha, peça por peça.", spread: 0.35, eyebrow: "03 · Assistência técnica" },
  { at: 0.88, text: "E entrega pronto.", spread: 0, eyebrow: "04 · Assistência técnica" },
];
