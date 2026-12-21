"use client";

/**
 * ScrollGradientReveal (Cycloto) — rising hill gradient.
 *
 * Uma colina de cor sobe da parte inferior da tela conforme a rolagem:
 * a borda dela é um gradiente borrado (o detalhe azul) e o interior é a
 * cor "depois" (afterColor). Tela sticky durante a travessia, film grain
 * contra banding e fallback em gradiente CSS sem WebGL.
 *
 * Adaptação Cariocas Infocel:
 * - Fica ABAIXO do marquee, como faixa em fluxo normal:
 *   beforeColor = #1769FF, o azul do marquee (topo da faixa rente a ele,
 *   sem emenda); gradient = detalhe azul da marca na crista;
 *   afterColor = branco, a cor da seção clara seguinte — a cor da seção
 *   de destino tem prioridade, então a colina desemboca nela sem emenda.
 * - Animação curta/rápida: completa com pouca rolagem, sem deslizar muito.
 * - Textos before/after vazios: nenhum título some na transição.
 */

import { useEffect, useRef } from "react";

type ScrollGradientRevealProps = {
  /** Cor da tela antes da colina. "transparent" deixa a hero aparecer. */
  beforeColor?: string;
  /** Paradas do gradiente da borda, do detalhe claro ao escuro. */
  gradient?: string[];
  /** Cor do interior da colina (a cor da seção seguinte). */
  afterColor?: string;
  /** Telas de rolagem da travessia. Curto de propósito. */
  scrollLength?: number;
  /** Altura da curva da colina (0 = reta). */
  waveHeight?: number;
  /** Largura do borrão da borda gradiente. */
  softness?: number;
  /** Força do film grain. */
  grain?: number;
  /** Suavização do progresso (lerp por frame). */
  smoothness?: number;
  label?: string;
  className?: string;
};

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uProgress;
uniform float uTime;
uniform float uWave;
uniform float uSoft;
uniform float uGrain;
uniform vec3 uBefore;
uniform float uBeforeAlpha;
uniform vec3 uAfter;
uniform vec3 uGrad0;
uniform vec3 uGrad1;
uniform vec3 uGrad2;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float p = uProgress;

  // Colina: nasce abaixo da tela, crista curva no meio da travessia,
  // assenta acima do topo. Interior = afterColor.
  float dome = sin(uv.x * 3.14159265) * uWave * sin(p * 3.14159265);
  float edge = mix(-0.22, 1.08, p) + dome;
  float d = uv.y - edge; // > 0 acima da crista, < 0 dentro da colina

  // Cobertura borrada da borda gradiente (smoothstep invertido na mão:
  // edge0 > edge1 é comportamento indefinido em GLSL e vazava a cor
  // "antes" numa faixa no fim da animação)
  float cover = 1.0 - smoothstep(-uSoft * 0.45, uSoft, d);

  // Gradiente da borda: interior afterColor, azul escuro, azul da marca
  // e detalhe luminoso bem na crista, onde a cobertura ainda é alta.
  float s = clamp(d / uSoft * 0.5 + 0.5, 0.0, 1.0); // 1 topo da borda, 0 interior
  vec3 col = uAfter;
  col = mix(col, uGrad2, smoothstep(0.10, 0.34, s));
  col = mix(col, uGrad1, smoothstep(0.30, 0.52, s));
  col = mix(col, uGrad0, smoothstep(0.48, 0.66, s));
  col = mix(col, uGrad1, smoothstep(0.78, 1.0, s));
  // Linha luminosa da crista
  col += uGrad0 * exp(-abs(d) * 34.0) * 0.55;

  // Film grain contra banding, só onde a colina cobre
  float g = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * uGrain;
  col += g;

  vec3 outCol = mix(uBefore, col, cover);
  float outAlpha = mix(uBeforeAlpha, 1.0, cover);
  gl_FragColor = vec4(outCol, outAlpha);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3 ? h.split("").map((c) => c + c).join("") : h,
    16,
  );
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function ScrollGradientReveal({
  beforeColor = "transparent",
  gradient = ["#398BFF", "#1769FF", "#0A2456"],
  afterColor = "#141414",
  scrollLength = 0.45,
  waveHeight = 0.14,
  softness = 0.16,
  grain = 0.035,
  smoothness = 0.16,
  label = "Transição gradiente",
  className = "",
}: ScrollGradientRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const fallback = fallbackRef.current;
    if (!wrap || !canvas) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Sem movimento: faixa curta com o gradiente parado grafite -> azul -> branco.
      wrap.style.height = "24svh";
      canvas.style.display = "none";
      if (fallback) {
        fallback.style.display = "block";
        fallback.style.height = "100%";
        fallback.style.transform = "none";
        fallback.style.background = `linear-gradient(180deg, ${beforeColor} 0%, ${gradient[1] ?? gradient[0]} 45%, ${afterColor} 100%)`;
      }
      return;
    }

    const gl =
      canvas.getContext("webgl", { alpha: true, antialias: false }) ||
      (canvas.getContext("experimental-webgl", {
        alpha: true,
      }) as WebGLRenderingContext | null);

    let program: WebGLProgram | null = null;
    let uniforms: Record<string, WebGLUniformLocation | null> = {};

    if (gl) {
      const compile = (type: number, src: string) => {
        const sh = gl.createShader(type);
        if (!sh) return null;
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
      };
      const vs = compile(gl.VERTEX_SHADER, VERT);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG);
      if (vs && fs) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) program = null;
        }
      }
      if (program) {
        gl.useProgram(program);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 3, -1, -1, 3]),
          gl.STATIC_DRAW,
        );
        const loc = gl.getAttribLocation(program, "aPos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        const names = [
          "uRes", "uProgress", "uTime", "uWave", "uSoft", "uGrain",
          "uBefore", "uBeforeAlpha", "uAfter", "uGrad0", "uGrad1", "uGrad2",
        ];
        uniforms = Object.fromEntries(
          names.map((n) => [n, gl.getUniformLocation(program as WebGLProgram, n)]),
        );
        const before =
          beforeColor === "transparent" ? [0, 0, 0] : hexToRgb(beforeColor);
        gl.uniform3f(uniforms.uBefore, before[0], before[1], before[2]);
        gl.uniform1f(uniforms.uBeforeAlpha, beforeColor === "transparent" ? 0 : 1);
        const after = hexToRgb(afterColor);
        gl.uniform3f(uniforms.uAfter, after[0], after[1], after[2]);
        const stops = [gradient[0], gradient[1] ?? gradient[0], gradient[2] ?? gradient[1] ?? gradient[0]];
        stops.forEach((stop, i) => {
          const rgb = hexToRgb(stop);
          gl.uniform3f(uniforms[`uGrad${i}`], rgb[0], rgb[1], rgb[2]);
        });
        gl.uniform1f(uniforms.uWave, waveHeight);
        gl.uniform1f(uniforms.uSoft, softness);
        gl.uniform1f(uniforms.uGrain, grain);
        if (fallback) fallback.style.display = "none";
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        if (gl) gl.viewport(0, 0, w, h);
      }
    };

    let target = 0;
    let current = -1;
    let raf = 0;
    let running = false;

    const measure = () => {
      const vh = window.innerHeight || 1;
      // Faixa em fluxo abaixo do marquee: começa quando o topo dela entra na
      // tela e completa rápido, com pouca rolagem, antes de sair de vista.
      const top = wrap.getBoundingClientRect().top;
      const start = vh * 0.98;
      const end = vh * (0.55 - scrollLength);
      target = Math.min(1, Math.max(0, (start - top) / Math.max(1, start - end)));
    };

    const draw = (now: number) => {
      if (gl && program) {
        resize();
        // Viewport sempre: se a altura da faixa mudar (svh) depois do
        // último resize, um viewport defasado deixava uma faixa sem
        // pintar no fim da animação.
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
        gl.uniform1f(uniforms.uProgress, current);
        gl.uniform1f(uniforms.uTime, now / 1000);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else if (fallback) {
        // Fallback sem WebGL: gradiente CSS subindo com o mesmo progresso.
        const y = 102 - current * 138;
        fallback.style.transform = `translateY(${y.toFixed(2)}%)`;
      }
    };

    const tick = (now: number) => {
      if (current < 0) current = target;
      current += (target - current) * smoothness;
      if (Math.abs(target - current) < 0.0005) current = target;
      draw(now);
      if (current !== target) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const kick = () => {
      measure();
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, [beforeColor, gradient, afterColor, scrollLength, waveHeight, softness, grain, smoothness]);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={label}
      className={`pointer-events-none relative overflow-hidden ${className}`}
      style={{ height: `calc(18svh + ${scrollLength * 100}svh)`, background: afterColor }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        <div
          ref={fallbackRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[140%]"
          style={{
            transform: "translateY(102%)",
            background: `linear-gradient(180deg, ${beforeColor} 0%, ${gradient[0]} 14%, ${gradient[1] ?? gradient[0]} 30%, ${gradient[2] ?? gradient[1] ?? gradient[0]} 52%, ${afterColor} 72%, ${afterColor} 100%)`,
          }}
        />
      </div>
    </div>
  );
}
