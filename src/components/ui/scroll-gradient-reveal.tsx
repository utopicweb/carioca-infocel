"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ScrollGradientReveal — transição WebGL "rising hill".
 *
 * Uma colina de gradiente sobe conforme a rolagem (seção sticky),
 * cobrindo a cor "antes" e desembocando na cor "depois", com troca
 * de texto no meio do caminho. Adaptado à identidade Cariocas Infocel:
 * escuro da hero -> azul da marca -> escuro do monte seu kit.
 */

type ScrollGradientRevealProps = {
  beforeLines?: [string, string];
  afterLines?: [string, string];
  /** Cor de fundo inicial (escuro da hero). */
  beforeColor?: string;
  /** Cor final, igual ao fundo da seção seguinte. */
  afterColor?: string;
  /** Gradiente da colina: topo luminoso, meio, base escura. */
  gradientColors?: [string, string, string];
  /** Quantas telas de rolagem a transição dura. */
  scrollLength?: number;
  /** Altura da crista da colina (0–0.5). */
  waveHeight?: number;
  /** Suavidade da borda da colina (0–1). */
  softness?: number;
  /** Intensidade do grão (0–0.15). */
  grain?: number;
  /** Texto inicial claro, para fundo inicial escuro. */
  beforeTextOnDark?: boolean;
  /** Sobe transparente sobre a seção anterior (hero), interligando as duas. */
  overlayPrevious?: boolean;
  className?: string;
};

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3 ? h.split("").map((c) => c + c).join("") : h,
    16,
  );
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
varying vec2 v_uv;
uniform float u_progress;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec3 u_before;
uniform vec3 u_after;
uniform vec3 u_grad_top;
uniform vec3 u_grad_mid;
uniform vec3 u_grad_bottom;
uniform float u_wave;
uniform float u_softness;
uniform float u_grain;
uniform float u_overlay;
uniform float u_bg_alpha;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);

  // Crista da colina: mais alta no centro, com ondulação leve.
  float center = exp(-pow((uv.x - 0.5) * 2.1, 2.0));
  float ripple = sin(uv.x * 6.2831 * 1.5 + u_time * 0.35) * 0.012;
  float hill = u_wave * center + ripple;

  // Fronteira sobe de baixo para cima conforme o progresso.
  // Nasce abaixo da tela (mesmo com a crista no centro), para nenhum
  // azul vazar enquanto o progresso está em 0.
  float boundary = mix(-0.5, 1.2, u_progress) + hill;
  float soft = max(u_softness, 0.001);
  float mask = 1.0 - smoothstep(boundary - soft, boundary + soft, uv.y);

  // Gradiente vertical da colina: base escura, meio azul, crista luminosa.
  float depth = clamp(uv.y / max(boundary, 0.001), 0.0, 1.0);
  vec3 grad = mix(u_grad_bottom, u_grad_mid, smoothstep(0.0, 0.65, depth));
  grad = mix(grad, u_grad_top, smoothstep(0.6, 1.0, depth));
  // Brilho discreto bem na crista.
  float crest = smoothstep(0.16, 0.0, abs(uv.y - boundary)) * step(0.001, u_progress) * step(u_progress, 0.999);
  grad += u_grad_top * crest * 0.12;

  // No trecho final a colina assenta na cor da seção seguinte.
  float settle = smoothstep(0.78, 1.0, u_progress);
  grad = mix(grad, u_after, settle);

  vec3 color = mix(u_before, grad, mask);

  // Grão baixo para tirar o aspecto chapado.
  float g = (hash(uv * u_resolution + fract(u_time) * 100.0) - 0.5) * u_grain;
  color += g * mask;

  // Sobre a seção anterior, só a colina é opaca; o fundo escuro só
  // entra quando a hero já saiu da tela (u_bg_alpha = 1).
  float alpha = mix(1.0, max(mask, u_bg_alpha), u_overlay);
  gl_FragColor = vec4(color, alpha);
}
`;

export default function ScrollGradientReveal({
  beforeLines = ["Seu celular merece", "o kit certo"],
  afterLines = ["Monte seu kit", "do seu jeito"],
  beforeColor = "#030303",
  afterColor = "#101114",
  gradientColors = ["#398BFF", "#1769FF", "#0A2456"],
  scrollLength = 1.9,
  waveHeight = 0.16,
  softness = 0.32,
  grain = 0.035,
  beforeTextOnDark = false,
  overlayPrevious = false,
  className = "",
}: ScrollGradientRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) {
      progressRef.current = 1;
      setProgress(1);
      return;
    }
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: true,
      premultipliedAlpha: false,
      powerPreference: "low-power",
    }) as WebGLRenderingContext | null;
    if (!gl) {
      setWebglOk(false);
      return;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglOk(false);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const loc = {
      progress: u("u_progress"),
      time: u("u_time"),
      resolution: u("u_resolution"),
      before: u("u_before"),
      after: u("u_after"),
      top: u("u_grad_top"),
      mid: u("u_grad_mid"),
      bottom: u("u_grad_bottom"),
      wave: u("u_wave"),
      softness: u("u_softness"),
      grain: u("u_grain"),
      overlay: u("u_overlay"),
      bgAlpha: u("u_bg_alpha"),
    };
    gl.uniform3fv(loc.before, hexToRgb(beforeColor));
    gl.uniform3fv(loc.after, hexToRgb(afterColor));
    gl.uniform3fv(loc.top, hexToRgb(gradientColors[0]));
    gl.uniform3fv(loc.mid, hexToRgb(gradientColors[1]));
    gl.uniform3fv(loc.bottom, hexToRgb(gradientColors[2]));
    gl.uniform1f(loc.wave, waveHeight);
    gl.uniform1f(loc.softness, softness);
    gl.uniform1f(loc.grain, grain);
    gl.uniform1f(loc.overlay, overlayPrevious ? 1 : 0);
    gl.uniform1f(loc.bgAlpha, overlayPrevious ? 0 : 1);

    let raf = 0;
    let visible = true;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const computeProgress = () => {
      const rect = section.getBoundingClientRect();
      const vh = canvas.clientHeight || window.innerHeight;
      let p: number;
      let bgAlpha = 1;
      if (overlayPrevious) {
        // A seção sobrepõe a hero: em repouso o progresso é 0 e nenhum
        // azul aparece na hero. Ao deslizar, a colina sobe enquanto a
        // hero sai, interligando as duas, e assenta exatamente quando
        // a seção seguinte chega na base da tela — sem tela preta vazia
        // entre a transição e o título do monte seu kit.
        const scrolled = -rect.top;
        p = Math.min(1, Math.max(0, scrolled / Math.max(scrollLength * vh, 1)));
        bgAlpha = 0;
      } else {
        const total = section.offsetHeight - vh;
        p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      }
      if (Math.abs(p - progressRef.current) > 0.0005) {
        progressRef.current = p;
        setProgress(p);
      }
      return { p, bgAlpha };
    };

    const draw = () => {
      resize();
      const { p, bgAlpha } = computeProgress();
      gl.uniform1f(loc.progress, p);
      gl.uniform1f(loc.bgAlpha, bgAlpha);
      gl.uniform1f(loc.time, (performance.now() - start) / 1000);
      gl.uniform2f(loc.resolution, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        }
      },
      { rootMargin: "20% 0px" },
    );
    io.observe(section);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [
    reduced,
    beforeColor,
    afterColor,
    gradientColors,
    waveHeight,
    softness,
    grain,
    overlayPrevious,
    scrollLength,
  ]);

  // Fallback sem WebGL: mesmo progresso via scroll, gradiente em CSS.
  useEffect(() => {
    if (reduced || webglOk) return;
    const section = sectionRef.current;
    if (!section) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        // Mesmo mapeamento do WebGL: com overlay, a colina sobe
        // enquanto a hero sai, a partir do primeiro deslize.
        const p = overlayPrevious
          ? Math.min(1, Math.max(0, -rect.top / Math.max(scrollLength * vh, 1)))
          : section.offsetHeight - vh > 0
            ? Math.min(1, Math.max(0, -rect.top / (section.offsetHeight - vh)))
            : 0;
        progressRef.current = p;
        setProgress(p);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced, webglOk, overlayPrevious, scrollLength]);

  const beforeOpacity = Math.min(1, Math.max(0, (0.3 - progress) / 0.16));
  const afterOpacity = Math.min(
    Math.min(1, Math.max(0, (progress - 0.35) / 0.25)),
    Math.min(1, Math.max(0, (1.02 - progress) / 0.17)),
  );

  const textBlock = (
    lines: [string, string],
    opacity: number,
    dark: boolean,
    accent: string,
  ) => (
    <div
      aria-hidden={opacity < 0.5}
      className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
      style={{
        opacity,
        transform: `translateY(${(1 - opacity) * (dark ? -18 : 18)}px)`,
      }}
    >
      <p
        className={`font-display text-[clamp(2.4rem,7vw,5.5rem)] font-extrabold leading-[1.02] tracking-tight ${
          dark ? "text-textdark" : "text-white"
        }`}
      >
        {lines[0]}
        <span className="block" style={{ color: accent }}>
          {lines[1]}
        </span>
      </p>
    </div>
  );

  if (reduced) {
    return (
      <section
        aria-label="Monte seu kit do seu jeito"
        className={`relative flex ${afterLines[0] || afterLines[1] ? "min-h-[70svh]" : "min-h-[24svh]"} items-center justify-center overflow-hidden ${className}`}
        style={{
          background: `linear-gradient(180deg, ${gradientColors[1]} 0%, ${gradientColors[2]} 45%, ${afterColor} 100%)`,
        }}
      >
        {(afterLines[0] || afterLines[1]) && textBlock(afterLines, 1, false, gradientColors[0])}
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Transição para monte seu kit"
      className={`relative ${overlayPrevious ? "gradient-overlay" : ""} ${className}`}
      style={{
        // Com overlay: 100svh sobre a hero (margin-top negativo) + a
        // subida da colina. Quando ela assenta, a seção seguinte já
        // está na base da tela: título logo após, sem vazio preto.
        height: `calc(100svh + ${scrollLength * 100}svh)`,
      }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {webglOk ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            style={{ background: overlayPrevious ? "transparent" : beforeColor }}
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundColor: overlayPrevious ? "transparent" : beforeColor,
              backgroundImage:
                progress <= 0
                  ? "none"
                  : `linear-gradient(180deg, transparent 0%, transparent ${(1 - progress) * 100}%, ${gradientColors[0]} ${Math.min(100, (1 - progress) * 100 + 12)}%, ${gradientColors[1]} ${Math.min(100, (1 - progress) * 100 + 45)}%, ${afterColor} 100%)`,
            }}
          />
        )}
        {(beforeLines[0] || beforeLines[1]) &&
          textBlock(beforeLines, beforeOpacity, !beforeTextOnDark, beforeTextOnDark ? "#A9D2FF" : gradientColors[1])}
        {(afterLines[0] || afterLines[1]) &&
          textBlock(afterLines, afterOpacity, false, "#A9D2FF")}
      </div>
    </section>
  );
}
