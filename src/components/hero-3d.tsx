
"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {ArrowDown,ChevronRight,ShieldCheck,Sparkles,Wrench} from "lucide-react";
import * as THREE from "three";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

export default function Hero3D(){
 const sectionRef=useRef<HTMLElement>(null);const canvasRef=useRef<HTMLCanvasElement>(null);const [phase,setPhase]=useState(0);
 useEffect(()=>{
  const canvas=canvasRef.current!,section=sectionRef.current!;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x020617,.045);
  const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,.2,9);
  scene.add(new THREE.AmbientLight(0xffffff,.65));
  const key=new THREE.PointLight(0x38bdf8,55,20);key.position.set(4,4,5);scene.add(key);
  const rim=new THREE.PointLight(0x2563eb,45,20);rim.position.set(-5,-2,3);scene.add(rim);
  const portal=new THREE.Group();scene.add(portal);
  [2.55,2.25,1.95].forEach((r,i)=>{
   const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.025+i*.012,16,180),new THREE.MeshBasicMaterial({color:i===1?0x7dd3fc:0x2563eb,transparent:true,opacity:.85-i*.15}));
   ring.rotation.set(i*.35,i*.5,i*.2);portal.add(ring);
  });
  const disc=new THREE.Mesh(new THREE.CircleGeometry(2.35,80),new THREE.MeshBasicMaterial({color:0x0ea5e9,transparent:true,opacity:.10,side:THREE.DoubleSide}));portal.add(disc);
  const particleGeo=new THREE.BufferGeometry();const pos=new Float32Array(700*3);
  for(let i=0;i<700;i++){const a=Math.random()*Math.PI*2,r=1.8+Math.random()*2.8;pos[i*3]=Math.cos(a)*r;pos[i*3+1]=Math.sin(a)*r;pos[i*3+2]=(Math.random()-.5)*2.5}
  particleGeo.setAttribute("position",new THREE.BufferAttribute(pos,3));
  const particles=new THREE.Points(particleGeo,new THREE.PointsMaterial({color:0x7dd3fc,size:.025,transparent:true,opacity:.8}));portal.add(particles);

  const phone=new THREE.Group();scene.add(phone);
  const mat=(color:number,rough=.28,metal=.65)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
  function roundedBox(w:number,h:number,d:number,color:number){
   const shape=new THREE.Shape();const r=.18,x=-w/2,y=-h/2;
   shape.moveTo(x+r,y);shape.lineTo(x+w-r,y);shape.quadraticCurveTo(x+w,y,x+w,y+r);shape.lineTo(x+w,y+h-r);shape.quadraticCurveTo(x+w,y+h,x+w-r,y+h);shape.lineTo(x+r,y+h);shape.quadraticCurveTo(x,y+h,x,y+h-r);shape.lineTo(x,y+r);shape.quadraticCurveTo(x,y,x+r,y);
   const geo=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:3,curveSegments:12});geo.center();
   return new THREE.Mesh(geo,mat(color));
  }
  type Part={obj:THREE.Object3D;home:THREE.Vector3;out:THREE.Vector3;rot:THREE.Euler};
  const parts:Part[]=[];
  function addPart(obj:THREE.Object3D,home:[number,number,number],out:[number,number,number],rot:[number,number,number]=[0,0,0]){
   obj.position.set(...home);phone.add(obj);parts.push({obj,home:new THREE.Vector3(...home),out:new THREE.Vector3(...out),rot:new THREE.Euler(...rot)});return obj;
  }
  addPart(roundedBox(1.75,3.65,.16,0x111827),[0,0,-.28],[0,0,-1.15],[.08,-.25,0]); // corpo
  const screen=roundedBox(1.58,3.42,.07,0x020617);addPart(screen,[0,0,.18],[0,.15,1.25],[-.08,.28,0]);
  const display=new THREE.Mesh(new THREE.PlaneGeometry(1.38,3.05),new THREE.MeshBasicMaterial({color:0x0ea5e9,transparent:true,opacity:.72}));
  display.position.z=.055;screen.add(display);
  const notch=new THREE.Mesh(new THREE.CircleGeometry(.055,32),new THREE.MeshBasicMaterial({color:0x020617}));notch.position.set(0,1.48,.06);screen.add(notch);
  addPart(roundedBox(1.15,2.15,.12,0x1d4ed8),[-.12,-.35,-.05],[-1.65,-.65,.25],[.15,.5,-.18]); // bateria
  const board=roundedBox(1.35,1.05,.08,0x065f46);addPart(board,[0,1.05,-.02],[1.55,1.25,.1],[-.2,-.45,.15]);
  [[-.32,.22],[.3,.2],[-.28,-.28],[.34,-.3]].forEach(([x,y])=>{const chip=new THREE.Mesh(new THREE.BoxGeometry(.34,.34,.06),mat(0x0f172a,.2,.8));chip.position.set(x,y,.07);board.add(chip)});
  const camModule=roundedBox(.72,.95,.14,0x1e293b);addPart(camModule,[-.38,1.18,.08],[-1.7,1.55,.65],[.25,.55,.2]);
  [[-.16,.22],[.17,.22],[0,-.25]].forEach(([x,y])=>{const lens=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.08,40),mat(0x020617,.12,.9));lens.rotation.x=Math.PI/2;lens.position.set(x,y,.1);camModule.add(lens);const glass=new THREE.Mesh(new THREE.CircleGeometry(.075,32),new THREE.MeshBasicMaterial({color:0x38bdf8}));glass.position.set(x,y,.145);camModule.add(glass)});
  addPart(roundedBox(.55,.55,.1,0x334155),[.45,-1.25,.02],[1.65,-1.45,.45],[-.2,-.5,-.25]); // alto-falante / módulo
  phone.rotation.set(.08,-.38,-.06);phone.position.x=1.15;
  portal.position.x=1.15;

  let progress=reduced?.18:0,target=progress,raf=0,visible=true;
  const resize=()=>{const r=canvas.parentElement!.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();const mobile=r.width<820;phone.position.x=mobile?0:1.25;portal.position.x=mobile?0:1.25;phone.position.y=mobile?-.75:0;portal.position.y=mobile?-.75:0;const s=mobile?.78:1;phone.scale.setScalar(s);portal.scale.setScalar(s)};
  resize();addEventListener("resize",resize);
  gsap.registerPlugin(ScrollTrigger);
  const tween=reduced?null:gsap.to({value:0},{value:1,ease:"none",scrollTrigger:{trigger:section,start:"top top",end:"bottom bottom",scrub:.65,onUpdate:self=>{target=self.progress;setPhase(self.progress<.28?0:self.progress<.62?1:self.progress<.86?2:3)}}});
  const clock=new THREE.Clock();
  const animate=()=>{raf=requestAnimationFrame(animate);if(!visible)return;const t=clock.getElapsedTime();progress+=(target-progress)*.065;
   const emerge=THREE.MathUtils.smoothstep(progress,0,.24);
   const explode=THREE.MathUtils.smoothstep(progress,.34,.62)*(1-THREE.MathUtils.smoothstep(progress,.72,.9));
   phone.visible=emerge>.01;phone.scale.setScalar((canvas.clientWidth<820?.78:1)*(.55+.45*emerge));
   phone.rotation.y=-.42+progress*1.05+Math.sin(t*.55)*.035;phone.rotation.x=.08+Math.sin(t*.4)*.025;
   phone.position.y=(canvas.clientWidth<820?-.75:0)+Math.sin(t*.9)*.07;
   parts.forEach((p,i)=>{p.obj.position.lerpVectors(p.home,p.out,explode);p.obj.rotation.set(p.rot.x*explode,p.rot.y*explode,p.rot.z*explode);p.obj.position.y+=Math.sin(t*1.1+i)*.018*explode});
   portal.rotation.z=t*.12;portal.rotation.x=Math.sin(t*.35)*.12;particles.rotation.z=-t*.05;
   const portalScale=.72+emerge*.34+explode*.12;portal.scale.setScalar((canvas.clientWidth<820?.78:1)*portalScale);
   disc.material.opacity=.06+emerge*.1;
   camera.position.z=9.4-progress*.8;camera.lookAt(phone.position.x,phone.position.y,0);
   renderer.render(scene,camera);
  };animate();
  const io=new IntersectionObserver(([e])=>visible=e.isIntersecting);io.observe(section);
  return ()=>{cancelAnimationFrame(raf);removeEventListener("resize",resize);io.disconnect();tween?.scrollTrigger?.kill();tween?.kill();renderer.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();(o.material as THREE.Material).dispose()}})};
 },[]);
 const phases=[
  ["Tecnologia que protege.","Acessórios premium e assistência especializada para o seu celular continuar no seu ritmo."],
  ["Por dentro, cada detalhe importa.","Tela, bateria, câmeras e componentes: conhecimento técnico para cuidar do seu aparelho."],
  ["Reconstruído para voltar à rotina.","Diagnóstico claro, atendimento presencial e soluções sem complicação."],
  ["Agora, escolha seus acessórios.","Capas, películas, energia e áudio em uma loja clara, rápida e fácil de comprar."],
 ];
 return <section ref={sectionRef} className="relative bg-slate-950 text-white" style={{height:"340vh"}}>
  <div className="sticky top-0 h-screen overflow-hidden pt-24">
   <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(37,99,235,.34),transparent_34%),radial-gradient(circle_at_15%_20%,rgba(14,165,233,.16),transparent_28%)]"/>
   <div className="absolute inset-0 opacity-[.13] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]"/>
   <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-label="Animação 3D demonstrativa de smartphone emergindo de portal azul, desmontando e sendo reconstruído"/>
   <div className="relative z-10 mx-auto flex h-full max-w-7xl items-start px-4 pt-[8vh] sm:px-6 lg:items-center lg:px-8 lg:pt-0">
    <div className="max-w-2xl">
     <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[.22em] text-blue-200"><Sparkles className="h-4 w-4"/> Acessórios · Assistência · Rio de Janeiro</p>
     <h1 className="font-[family-name:var(--font-sora)] text-5xl font-extrabold leading-[.98] tracking-tight sm:text-6xl lg:text-7xl">{phases[phase][0]}</h1>
     <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{phases[phase][1]}</p>
     <div className="mt-8 flex flex-wrap gap-3">
      <Link href="/loja" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 font-bold shadow-lg shadow-blue-600/30 hover:bg-blue-500">Ver acessórios <ChevronRight className="h-5 w-5"/></Link>
      <Link href="/assistencia" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 font-bold backdrop-blur hover:border-blue-400"><Wrench className="h-5 w-5"/>Assistência técnica</Link>
     </div>
     <div className="mt-8 hidden items-center gap-6 text-sm text-slate-300 md:flex"><span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-blue-400"/>Compra demonstrativa segura</span><span>Entrega no Rio · frete a confirmar</span></div>
    </div>
   </div>
   <a href="#vitrine" className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-slate-950/60 px-4 py-2 text-sm font-bold backdrop-blur hover:border-blue-400">Pular introdução <ArrowDown className="h-4 w-4 animate-bounce"/></a>
   <div className="absolute bottom-7 right-6 z-20 hidden gap-2 md:flex">{phases.map((_,i)=><span key={i} className={`h-1.5 rounded-full transition-all ${phase===i?"w-10 bg-blue-400":"w-4 bg-white/25"}`}/>)}</div>
  </div>
 </section>
}
