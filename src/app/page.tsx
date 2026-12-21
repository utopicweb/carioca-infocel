import Link from "next/link";
import {ArrowRight,BadgeCheck,Cable,Gem,Headphones,Layers,MonitorSmartphone,Percent,Plug,ShieldCheck,Smartphone,Wrench,Zap} from "lucide-react";
import Hero from "@/components/Hero";
import {disassemblyPhases} from "@/components/hero-phases";
import ForgeHardwareHero from "@/components/ui/forge-hardware-hero";
import CinematicKitTransition from "@/components/cinematic-kit-transition";
import MarqueeBand from "@/components/marquee-band";
import ScrollCamera from "@/components/ScrollCamera";
import ProductCard from "@/components/product-card";
import {products} from "@/data/products";

const benefits:[string,React.ElementType][]=[
 ["Qualidade garantida",ShieldCheck],
 ["Atendimento especializado",Zap],
 ["Compra segura",BadgeCheck],
 ["As melhores marcas",Gem],
];
const featuredSlugs=["capa-magsafe-transparente","pelicula-vidro-3d","carregador-turbo-25w","fone-bluetooth-pro"];
export default function Home(){
 const featured=featuredSlugs.map(slug=>products.find(p=>p.slug===slug)).filter(Boolean) as typeof products;
 return <>
 {/* Aprovado e preservado: hero de vídeo -> faixa "Monte seu kit" -> kit 100vh grafite. */}
 <div style={{background:"#030303"}}>
 <Hero videoSrc="/videos/hero-exemplo.mp4" phases={disassemblyPhases} showHud={false}/>
 <CinematicKitTransition/>
 <ForgeHardwareHero/>
 </div>
  <MarqueeBand/>
 <ScrollCamera title="Nossos serviços." card1Src="/images/servicos/acessorios.webp" card1Alt="Acessórios para celular" card1Label="Acessórios" card2Src="/images/servicos/assistencia.webp" card2Alt="Assistência técnica para celular" card2Label="Assistência" card3Src="/images/servicos/troca-tela.webp" card3Alt="Troca de tela de celular" card3Label="Troca de tela"/>
 {/* Acessórios em destaque (referência) */}
 <section id="vitrine" className="scroll-mt-28 bg-white"><div className="ds-container py-16 sm:py-20">
  <p className="ds-eyebrow">Nossos produtos</p>
  <div className="mt-2 flex flex-wrap items-end justify-between gap-4"><div><h2 className="section-title">Acessórios em destaque</h2><p className="mt-2 text-muted">Qualidade, estilo e proteção para o seu dia a dia.</p></div><Link href="/loja" className="inline-flex items-center gap-1.5 font-bold text-brand hover:underline">Ver todos <ArrowRight className="h-4 w-4"/></Link></div>
  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featured.map(p=><ProductCard key={p.slug} product={p}/>)}</div>
  {/* Banner Proteção completa (referência) */}
  <Link href="/loja" id="ofertas" className="group relative mt-10 block scroll-mt-28 overflow-hidden rounded-[20px] bg-ink text-white" aria-label="Proteção completa para o seu celular — ver kits">
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src="/images/banners/banner-campanha-oferta.webp" alt="" className="aspect-[16/7] w-full object-cover object-[72%_center] transition duration-700 group-hover:scale-[1.02] sm:aspect-[16/5]"/>
   <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent"/>
   <span className="absolute inset-0 flex max-w-[68%] flex-col items-start justify-center p-6 sm:p-10 lg:p-12">
    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/60">Monte seu kit</span>
    <span className="mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">Proteção completa<br/>para o seu celular.</span>
    <span className="mt-3 hidden text-sm leading-relaxed text-white/75 sm:block sm:text-base">Capas, películas, carregadores e muito mais,<br/>com o melhor custo-benefício.</span>
    <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#141414] transition group-hover:gap-3">Ver kits <ArrowRight className="h-4 w-4"/></span>
   </span>
  </Link>
 </div></section>
 {/* Assistência (referência) */}
 <section className="relative overflow-hidden bg-ink text-white">
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src="/images/banners/banner-assistencia-tecnica.webp" alt="Técnico consertando celular na bancada" className="absolute inset-0 h-full w-full object-cover object-[72%_center]"/>
  <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10"/>
  <div className="ds-container relative py-24 sm:py-32">
   <div className="max-w-xl">
    <p className="ds-eyebrow ds-eyebrow-light">Assistência técnica</p>
    <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Seu aparelho<br/>como novo de novo.</h2>
    <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">Serviço técnico especializado para smartphones e acessórios. Avaliação presencial, sem agendamento complexo.</p>
    <Link href="/assistencia" className="btn btn-primary mt-8"><Wrench className="h-5 w-5"/>Solicitar orçamento</Link>
   </div>
  </div>
 </section>
 {/* Benefícios + Ofertas imperdíveis (referência), fundo escuro igual ao footer */}
 <section className="bg-[#070B14] pb-16 pt-12 text-white sm:pb-20"><div className="ds-container">
  <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
   {benefits.map(([label,Icon])=><div key={label} className="flex flex-col items-center gap-2.5 px-4 text-center lg:[&:not(:last-child)]:border-r lg:border-white/10">
    <Icon className="h-7 w-7 text-luminous" strokeWidth={1.7} aria-hidden/>
    <span className="max-w-[10rem] text-sm font-semibold leading-snug text-white/85">{label}</span>
   </div>)}
  </div>
  <div className="relative mt-12 overflow-hidden rounded-[20px] bg-gradient-to-r from-brand to-[#0a2a7a] px-8 py-10 sm:px-12">
   <div className="flex flex-wrap items-center gap-6 sm:gap-10">
    <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-white/50"><Percent className="h-9 w-9" aria-hidden/></span>
    <div className="min-w-[220px] flex-1">
     <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Ofertas imperdíveis</h2>
     <p className="mt-2 max-w-md text-white/80">Aproveite os melhores preços em acessórios e assistência técnica.</p>
    </div>
    <Link href="/loja" className="inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 font-bold transition hover:bg-white hover:text-[#0a2a7a]">Ver ofertas <ArrowRight className="h-4 w-4"/></Link>
   </div>
  </div>
 </div></section>
 </>;
}
