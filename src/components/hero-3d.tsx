"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ChevronRight, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hero cinematográfica Cariocas Infocel (sequência desenhada por Erick):
 * 1) portal azul abre atrás do telefone;
 * 2) acessórios (capas, fone, carregador, cabo) saem do portal e flutuam ao redor;
 * 3) acessórios voltam e se escondem atrás do telefone;
 * 4) telefone deita;
 * 5) componentes abrem para cima em coluna (assistência técnica).
 * Texto por fase explica: acessórios = loja, desmontagem = assistência.
 */
export default function Hero3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const section = sectionRef.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduced);
    if (reduced) setPhase(1);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x101114, 0.04);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.2, 9.4);
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const key = new THREE.PointLight(0x398bff, 55, 22);
    key.position.set(4, 4, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x1769ff, 45, 22);
    rim.position.set(-5, -2, 3);
    scene.add(rim);

    const stage = new THREE.Group();
    scene.add(stage);

    // ---------- Portal (atrás do telefone) ----------
    const portal = new THREE.Group();
    portal.position.z = -0.85;
    stage.add(portal);
    const ringMats: THREE.MeshBasicMaterial[] = [];
    [2.6, 2.3, 2.0].forEach((r, i) => {
      const m = new THREE.MeshBasicMaterial({
        color: i === 1 ? 0x398bff : 0x1769ff,
        transparent: true,
        opacity: 0,
      });
      ringMats.push(m);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.028 + i * 0.012, 16, 180), m);
      ring.rotation.set(i * 0.32, i * 0.45, i * 0.2);
      portal.add(ring);
    });
    const discMat = new THREE.MeshBasicMaterial({
      color: 0x398bff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    portal.add(new THREE.Mesh(new THREE.CircleGeometry(2.4, 80), discMat));
    const particleGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.9 + Math.random() * 2.6;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a) * r;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x398bff,
      size: 0.025,
      transparent: true,
      opacity: 0,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    portal.add(particles);

    // ---------- Helpers ----------
    const mat = (color: number, rough = 0.3, metal = 0.55) =>
      new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
    function roundedBox(w: number, h: number, d: number, color: number, rough = 0.3, metal = 0.55) {
      const shape = new THREE.Shape();
      const r = Math.min(0.18, w / 3, h / 3);
      const x = -w / 2;
      const y = -h / 2;
      shape.moveTo(x + r, y);
      shape.lineTo(x + w - r, y);
      shape.quadraticCurveTo(x + w, y, x + w, y + r);
      shape.lineTo(x + w, y + h - r);
      shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      shape.lineTo(x + r, y + h);
      shape.quadraticCurveTo(x, y + h, x, y + h - r);
      shape.lineTo(x, y + r);
      shape.quadraticCurveTo(x, y, x + r, y);
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: d,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 3,
        curveSegments: 12,
      });
      geo.center();
      return new THREE.Mesh(geo, mat(color, rough, metal));
    }

    // ---------- Telefone e componentes ----------
    const phone = new THREE.Group();
    stage.add(phone);
    type Part = { obj: THREE.Object3D; home: THREE.Vector3; out: THREE.Vector3; rot: THREE.Euler };
    const parts: Part[] = [];
    function addPart(
      obj: THREE.Object3D,
      home: [number, number, number],
      out: [number, number, number],
      rot: [number, number, number] = [0, 0, 0],
    ) {
      obj.position.set(...home);
      phone.add(obj);
      parts.push({ obj, home: new THREE.Vector3(...home), out: new THREE.Vector3(...out), rot: new THREE.Euler(...rot) });
      return obj;
    }
    // Componentes abrem para cima em coluna (nada para os lados)
    addPart(roundedBox(1.75, 3.65, 0.16, 0x252932), [0, 0, -0.28], [0, -1.55, -0.1], [0.05, -0.2, 0]); // corpo
    const screen = roundedBox(1.58, 3.42, 0.07, 0x101114);
    addPart(screen, [0, 0, 0.18], [0, 1.5, 1.55], [-0.06, 0.22, 0]); // tela (topo da coluna)
    const display = new THREE.Mesh(
      new THREE.PlaneGeometry(1.38, 3.05),
      new THREE.MeshBasicMaterial({ color: 0x398bff, transparent: true, opacity: 0.75 }),
    );
    display.position.z = 0.055;
    screen.add(display);
    const notch = new THREE.Mesh(
      new THREE.CircleGeometry(0.055, 32),
      new THREE.MeshBasicMaterial({ color: 0x101114 }),
    );
    notch.position.set(0, 1.48, 0.06);
    screen.add(notch);
    addPart(roundedBox(1.15, 2.15, 0.12, 0x1769ff), [-0.12, -0.35, -0.05], [0, 0.75, 1.05], [0.12, 0.4, -0.12]); // bateria
    const board = roundedBox(1.35, 1.05, 0.08, 0x252932);
    addPart(board, [0, 1.05, -0.02], [0, 0.1, 0.68], [-0.15, -0.35, 0.1]); // placa
    [[-0.32, 0.22], [0.3, 0.2], [-0.28, -0.28], [0.34, -0.3]].forEach(([x, y]) => {
      const chip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.06), mat(0x101114, 0.2, 0.8));
      chip.position.set(x, y, 0.07);
      board.add(chip);
    });
    const camModule = roundedBox(0.72, 0.95, 0.14, 0x252932);
    addPart(camModule, [-0.38, 1.18, 0.08], [0, -0.55, 0.95], [0.2, 0.45, 0.15]); // câmeras
    [[-0.16, 0.22], [0.17, 0.22], [0, -0.25]].forEach(([x, y]) => {
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 40), mat(0x101114, 0.12, 0.9));
      lens.rotation.x = Math.PI / 2;
      lens.position.set(x, y, 0.1);
      camModule.add(lens);
      const glass = new THREE.Mesh(
        new THREE.CircleGeometry(0.075, 32),
        new THREE.MeshBasicMaterial({ color: 0x398bff }),
      );
      glass.position.set(x, y, 0.145);
      camModule.add(glass);
    });
    addPart(roundedBox(0.55, 0.55, 0.1, 0x252932), [0.45, -1.25, 0.02], [0, -1.05, 0.45], [-0.15, -0.4, -0.2]); // módulo inferior

    // ---------- Acessórios (saem do portal) ----------
    function makeCase(color: number, clear = false) {
      const g = new THREE.Group();
      const body = roundedBox(0.95, 1.95, 0.09, color, clear ? 0.12 : 0.42, clear ? 0.1 : 0.25);
      if (clear) {
        (body.material as THREE.MeshStandardMaterial).transparent = true;
        (body.material as THREE.MeshStandardMaterial).opacity = 0.45;
      }
      g.add(body);
      const inner = new THREE.Mesh(
        new THREE.PlaneGeometry(0.78, 1.78),
        new THREE.MeshStandardMaterial({
          color: clear ? 0x398bff : 0x101114,
          roughness: 0.5,
          metalness: 0.2,
          transparent: true,
          opacity: clear ? 0.22 : 0.85,
        }),
      );
      inner.position.z = 0.055;
      g.add(inner);
      const bump = roundedBox(0.44, 0.44, 0.05, clear ? 0x8a929f : 0x101114, 0.35, 0.4);
      bump.position.set(-0.2, 0.66, 0.07);
      g.add(bump);
      return g;
    }
    function makeEarbuds() {
      const g = new THREE.Group();
      const box = roundedBox(0.9, 0.72, 0.38, 0xffffff, 0.32, 0.08);
      box.position.y = -0.28;
      g.add(box);
      const lid = roundedBox(0.9, 0.3, 0.38, 0xf4f6f8, 0.32, 0.08);
      lid.position.set(0, 0.22, -0.22);
      lid.rotation.x = -0.85;
      g.add(lid);
      [-0.34, 0.34].forEach((x, i) => {
        const bud = new THREE.Group();
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 32), mat(0xffffff, 0.28, 0.05));
        bud.add(head);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.42, 20), mat(0xffffff, 0.28, 0.05));
        stem.position.y = -0.3;
        bud.add(stem);
        bud.position.set(x, 0.62, 0.1);
        bud.rotation.z = i === 0 ? 0.35 : -0.35;
        g.add(bud);
      });
      return g;
    }
    function makeCharger() {
      const g = new THREE.Group();
      g.add(roundedBox(0.64, 0.64, 0.58, 0xffffff, 0.32, 0.08));
      [-0.16, 0.16].forEach((x) => {
        const prong = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.44, 16), mat(0x8a929f, 0.25, 0.9));
        prong.position.set(x, -0.5, 0);
        g.add(prong);
      });
      const port = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.05), mat(0x252932, 0.3, 0.6));
      port.position.set(0, 0.34, 0.1);
      g.add(port);
      return g;
    }
    function makeCable() {
      const g = new THREE.Group();
      [0.5, 0.37].forEach((r, i) => {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(r, 0.055, 14, 90), mat(0x252932, 0.45, 0.35));
        coil.position.z = i * 0.09;
        g.add(coil);
      });
      const plugA = roundedBox(0.16, 0.42, 0.14, 0x8a929f, 0.25, 0.85);
      plugA.position.set(-0.62, -0.42, 0.05);
      plugA.rotation.z = 0.7;
      g.add(plugA);
      const plugB = roundedBox(0.16, 0.42, 0.14, 0x8a929f, 0.25, 0.85);
      plugB.position.set(0.35, -0.78, 0.05);
      plugB.rotation.z = -0.35;
      g.add(plugB);
      return g;
    }

    type Accessory = {
      obj: THREE.Group;
      out: THREE.Vector3;
      rot: THREE.Euler;
      mats: { m: THREE.Material & { opacity: number }; base: number }[];
    };
    const accessories: Accessory[] = [];
    function addAccessory(obj: THREE.Group, out: [number, number, number], rot: [number, number, number]) {
      obj.position.set(0, 0, -0.95); // escondido atrás do telefone, dentro do portal
      obj.scale.setScalar(0.08);
      stage.add(obj);
      const mats: Accessory["mats"] = [];
      obj.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          const m = o.material as THREE.Material & { opacity: number; transparent: boolean };
          m.transparent = true;
          mats.push({ m, base: m.opacity });
        }
      });
      accessories.push({ obj, out: new THREE.Vector3(...out), rot: new THREE.Euler(...rot), mats });
    }
    // Posições ao redor do telefone, como na imagem de referência
    addAccessory(makeCase(0x252932), [-2.45, 1.85, -0.35], [0.15, 0.55, 0.5]); // capa preta topo-esquerda
    addAccessory(makeCase(0x398bff, true), [-3.0, 0.35, -0.15], [-0.1, 0.7, 0.65]); // capa transparente esquerda
    addAccessory(makeCase(0x1769ff), [-2.35, -1.05, 0.05], [0.2, 0.45, 0.55]); // capa azul baixo-esquerda
    addAccessory(makeCase(0x252932), [2.5, 1.8, -0.35], [0.1, -0.55, -0.45]); // capa preta topo-direita
    addAccessory(makeCase(0x8a929f, true), [3.0, 0.25, -0.15], [-0.15, -0.7, -0.6]); // capa transparente direita
    addAccessory(makeEarbuds(), [-2.75, -2.05, 0.25], [0.1, 0.35, -0.08]); // fone baixo-esquerda
    addAccessory(makeCharger(), [2.35, -2.1, 0.25], [0.25, -0.4, 0.5]); // carregador baixo-direita
    addAccessory(makeCable(), [3.05, -1.15, 0.1], [0.15, -0.3, 0.2]); // cabo direita

    // ---------- Layout responsivo ----------
    let baseScale = 0.9;
    let mobile = false;
    const resize = () => {
      const r = canvas.parentElement!.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
      mobile = r.width < 820;
      baseScale = mobile ? 0.6 : 0.9;
      stage.position.x = mobile ? 0 : 1.85;
      stage.position.y = mobile ? -1.7 : 0;
    };
    resize();
    addEventListener("resize", resize);

    // ---------- Linha do tempo pelo scroll (GSAP ScrollTrigger) ----------
    let progress = reduced ? 0.42 : 0;
    let target = progress;
    gsap.registerPlugin(ScrollTrigger);
    const tween = reduced
      ? null
      : gsap.to(
          { value: 0 },
          {
            value: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.65,
              onUpdate: (self) => {
                target = self.progress;
                const p = self.progress;
                setPhase(p < 0.14 ? 0 : p < 0.52 ? 1 : p < 0.7 ? 2 : p < 0.84 ? 3 : 4);
              },
            },
          },
        );

    const seg = (p: number, a: number, b: number) => THREE.MathUtils.smoothstep(p, a, b);
    const clock = new THREE.Clock();
    let raf = 0;
    let visible = true;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();
      progress += (target - progress) * 0.07;
      const p = progress;

      const portalOpen = seg(p, 0.01, 0.15);
      const portalFade = 1 - seg(p, 0.7, 0.86) * 0.55; // portal recua quando o telefone deita
      const lay = seg(p, 0.7, 0.84);
      const explode = seg(p, 0.82, 0.97);

      // Portal abre atrás do telefone
      const portalScale = baseScale * (0.25 + 0.75 * portalOpen) * (1 + explode * 0.08);
      portal.scale.setScalar(Math.max(portalScale, 0.001));
      portal.rotation.z = t * 0.1;
      portal.rotation.x = Math.sin(t * 0.35) * 0.1;
      particles.rotation.z = -t * 0.05;
      ringMats.forEach((m, i) => (m.opacity = portalOpen * portalFade * (0.9 - i * 0.16)));
      discMat.opacity = portalOpen * portalFade * 0.14;
      particleMat.opacity = portalOpen * portalFade * 0.85;

      // Acessórios saem do portal, flutuam, depois voltam e somem atrás do telefone
      accessories.forEach((acc, i) => {
        const out = seg(p, 0.13 + i * 0.016, 0.34 + i * 0.016);
        const back = seg(p, 0.53 + (accessories.length - i) * 0.012, 0.68 + (accessories.length - i) * 0.012);
        const amount = out * (1 - back);
        const hidden = new THREE.Vector3(0, 0, -0.95);
        acc.obj.position.lerpVectors(hidden, acc.out, amount);
        acc.obj.position.y += Math.sin(t * 1.15 + i * 1.4) * 0.07 * amount;
        acc.obj.rotation.set(
          acc.rot.x * amount + Math.sin(t * 0.7 + i) * 0.05 * amount,
          acc.rot.y * amount,
          acc.rot.z * amount,
        );
        acc.obj.scale.setScalar(Math.max(0.08 + 0.92 * amount, 0.001));
        acc.obj.visible = amount > 0.01;
        acc.mats.forEach(({ m, base }) => (m.opacity = base * Math.min(amount * 1.6, 1)));
      });

      // Telefone: flutua, deita e abre os componentes para cima
      phone.scale.setScalar(baseScale);
      phone.rotation.y = -0.36 + lay * 0.22 + Math.sin(t * 0.55) * 0.03 * (1 - lay);
      phone.rotation.x = 0.06 + Math.sin(t * 0.4) * 0.02 * (1 - lay) - lay * 1.02;
      phone.rotation.z = -0.04 * (1 - lay);
      phone.position.y = Math.sin(t * 0.9) * 0.06 * (1 - lay) - explode * 0.55;
      parts.forEach((part, i) => {
        part.obj.position.lerpVectors(part.home, part.out, explode);
        part.obj.rotation.set(part.rot.x * explode, part.rot.y * explode, part.rot.z * explode);
        part.obj.position.z += Math.sin(t * 1.1 + i) * 0.02 * explode;
      });

      camera.position.z = (mobile ? 10.6 : 9.3) + seg(p, 0.13, 0.36) * 0.9 - explode * 0.5;
      camera.lookAt(mobile ? 0 : 0.7, stage.position.y + 0.1, 0);
      renderer.render(scene, camera);
    };
    animate();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(section);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      io.disconnect();
      tween?.scrollTrigger?.kill();
      tween?.kill();
      renderer.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
    };
  }, []);

  const phases: [string, string, string][] = [
    [
      "01 · Portal aberto",
      "Tudo pro seu celular sai daqui.",
      "Role e veja: atrás do aparelho abre o portal da Cariocas Infocel, com acessórios e assistência no mesmo lugar.",
    ],
    [
      "02 · A gente vende acessório",
      "Capas, fone, carregador e cabo.",
      "Os periféricos saem do portal e flutuam ao redor do celular: proteção, áudio e energia pra rotina, na loja de acessórios.",
    ],
    [
      "03 · E também cuida dele",
      "Acessório guardado. Hora do cuidado.",
      "Os produtos voltam pra trás do aparelho porque a Cariocas não é só loja: quando o celular precisa, entra a assistência técnica.",
    ],
    [
      "04 · Assistência técnica",
      "Ele deita pra ser avaliado.",
      "Na assistência, o aparelho é aberto com cuidado e diagnóstico claro, atendimento presencial na unidade que você escolher.",
    ],
    [
      "05 · Por dentro, sem mistério",
      "Tela, bateria, placa e câmeras.",
      "Cada componente à mostra pra você entender o reparo antes de aprovar. Peça orçamento e leve o aparelho presencialmente.",
    ],
  ];
  const assistPhase = phase >= 3;

  return (
    <section ref={sectionRef} className="relative bg-ink text-white" style={{ height: reducedMotion ? "100vh" : "440vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden pt-24">
        <div className="hero-glow absolute inset-0" />
        <div className="hero-grid absolute inset-0" />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-label="Animação 3D: portal azul abre atrás do smartphone, acessórios saem e flutuam ao redor, voltam para trás do aparelho, que deita e abre os componentes para cima"
        />
        <div className="ds-container relative z-10 flex h-full items-start pt-14 lg:items-center lg:pt-0">
          <div className="max-w-2xl" aria-live="polite">
            <p className="mb-5 inline-flex items-center gap-2 rounded-button border border-luminous/30 bg-luminous/10 px-4 py-2 text-xs font-extrabold uppercase text-luminous">
              <Sparkles className="h-4 w-4" /> {phases[phase][0]}
            </p>
            <h1 className="ds-hero-h1">{phases[phase][1]}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{phases[phase][2]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/loja" className={`btn ${assistPhase ? "btn-secondary text-white" : "btn-primary"}`}>
                Ver acessórios <ChevronRight className="h-5 w-5" />
              </Link>
              <Link href="/assistencia" className={`btn ${assistPhase ? "btn-primary" : "btn-secondary text-white"}`}>
                <Wrench className="h-5 w-5" />
                Assistência técnica
              </Link>
            </div>
            <div className="mt-8 hidden items-center gap-6 text-sm text-muted md:flex">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-luminous" />
                Loja de acessórios · sem vender celular
              </span>
              <span>Entrega no Rio · frete a confirmar</span>
            </div>
          </div>
        </div>
        <a
          href="#vitrine"
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-button border border-white/20 bg-ink/60 px-4 py-2 text-sm font-bold backdrop-blur hover:border-luminous"
        >
          Pular introdução <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
        <div className="absolute bottom-7 right-6 z-20 hidden gap-2 md:flex" aria-hidden="true">
          {phases.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-button transition-all ${phase === i ? "w-10 bg-luminous" : "w-4 bg-white/25"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
