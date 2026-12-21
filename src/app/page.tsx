import Link from "next/link";
import {ArrowRight,Cable,Car,Headphones,Layers,MapPin,Percent,Smartphone,Wrench,Zap} from "lucide-react";
import Hero from "@/components/Hero";
import {disassemblyPhases} from "@/components/hero-phases";
import ForgeHardwareHero from "@/components/ui/forge-hardware-hero";
import CinematicKitTransition from "@/components/cinematic-kit-transition";
import MarqueeBand from "@/components/marquee-band";
import ScrollCamera from "@/components/ScrollCamera";
import ProductCard from "@/components/product-card";
import Newsletter from "@/components/newsletter";
import {products} from "@/data/products";
const cats:[string,React.ElementType][]=[["Capas",Smartphone],["Películas",Layers],["Energia",Zap],["Áudio",Headphones],["Cabos e adaptadores",Cable],["Suportes",Car]];
const featuredSlugs=["capa-magsafe-transparente","capa-couro-premium","pelicula-vidro-3d","carregador-turbo-25w"];
export default function Home(){
 const featured=featuredSlugs.map(slug=>products.find(p=>p.slug===slug)).filter(Boolean) as typeof products;
 return <>
 {/* Hero -> transição cinematográfica "Monte seu kit" -> kit 100vh grafite
     -> marquee azul/branca -> Nossos serviços. */}
 <div style={{background:"#030303"}}>
 <Hero videoSrc="/videos/hero-exemplo.mp4" phases={disassemblyPhases} showHud={false}/>
 <CinematicKitTransition/>
 <ForgeHardwareHero/>
 </div>
 <MarqueeBand/>
 <ScrollCamera title="Nossos serviços." card1Src="/images/servicos/acessorios.webp" card1Alt="Acessórios para celular" card1Label="Acessórios" card2Src="/images/servicos/assistencia.webp" card2Alt="Assistência técnica para celular" card2Label="Assistência" card3Src="/images/servicos/troca-tela.webp" card3Alt="Troca de tela de celular" card3Label="Troca de tela"/>
 <section id="vitrine" className="scroll-mt-28 bg-white"><div className="ds-container py-16 sm:py-20">
  <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="section-title">Acessórios em destaque</h2><p className="mt-2 text-muted">Os mais procurados para proteger, carregar e conectar.</p></div><Link href="/loja" className="inline-flex items-center gap-1.5 font-bold text-brand hover:underline">Ver todos <ArrowRight className="h-4 w-4"/></Link></div>
  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featured.map(p=><ProductCard key={p.slug} product={p}/>)}</div>
 </div></section>
 <section id="categorias" className="scroll-mt-28 bg-surface"><div className="ds-container py-16 sm:py-20">
  <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="section-title">Compre por categoria</h2><Link href="/loja" className="inline-flex items-center gap-1.5 font-bold text-brand hover:underline">Loja completa <ArrowRight className="h-4 w-4"/></Link></div>
  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
   {cats.map(([name,Icon])=><Link key={name} href={`/loja?cat=${encodeURIComponent(name)}`} className="group flex items-center gap-4 rounded-2xl border border-black/5 bg-white px-6 py-5 shadow-[0_1px_2px_rgb(23_26_32/.05)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgb(23_26_32/.10)]"><Icon className="h-6 w-6 shrink-0 text-brand" strokeWidth={1.7} aria-hidden/><strong className="font-display text-[15px] font-bold text-textdark">{name}</strong></Link>)}
  </div>
 </div></section>
 <section id="ofertas" className="scroll-mt-28 bg-white"><div className="ds-container py-16 sm:py-20">
  <h2 className="section-title">Ofertas em destaque</h2>
  <div className="mt-8 grid gap-6 lg:grid-cols-2">
   <Link href="/loja?cat=Capas" className="group relative block overflow-hidden rounded-[20px] bg-[#141414] text-white" aria-label="Combo Proteção capa e película — ver oferta">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/banners/banner-combo-protecao.webp" alt="" className="aspect-[16/7] w-full object-cover transition duration-700 group-hover:scale-[1.02]"/>
    <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent"/>
    <span className="absolute inset-0 flex max-w-[62%] flex-col items-start justify-center p-6 sm:p-10">
     <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/60">Proteção completa</span>
     <span className="mt-3 font-display text-[1.7rem] font-extrabold leading-[1.02] tracking-tight sm:text-4xl lg:text-[2.75rem]">Combo<br/>Proteção</span>
     <span className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">Capa + película 3D.<br/>15% off no kit completo.</span>
     <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#141414] transition group-hover:gap-3">Garantir oferta <ArrowRight className="h-4 w-4"/></span>
    </span>
   </Link>
   <Link href="/loja?cat=Energia" className="group relative block overflow-hidden rounded-[20px] bg-brand text-white" aria-label="Kit Energia e Áudio — ver ofertas">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/banners/banner-kit-energia-audio.webp" alt="" className="aspect-[16/7] w-full object-cover transition duration-700 group-hover:scale-[1.02]"/>
    <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0a2a7a]/45 via-transparent to-transparent"/>
    <span className="absolute inset-0 flex max-w-[62%] flex-col items-start justify-center p-6 sm:p-10">
     <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/65">Energia &amp; áudio</span>
     <span className="mt-3 font-display text-[1.7rem] font-extrabold leading-[1.02] tracking-tight sm:text-4xl lg:text-[2.75rem]">Kit Energia<br/>&amp; Áudio</span>
     <span className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">Carregador turbo +<br/>fone Bluetooth.</span>
     <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#0a2a7a] transition group-hover:gap-3">Ver ofertas <ArrowRight className="h-4 w-4"/></span>
    </span>
   </Link>
  </div>
  <Link href="/loja" className="group relative mt-6 block overflow-hidden rounded-[20px] bg-ink text-white" aria-label="Proteção completa para o seu celular — ver kits">
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src="/images/banners/banner-campanha-oferta.webp" alt="" className="aspect-[16/6] w-full object-cover object-[72%_center] transition duration-700 group-hover:scale-[1.02] sm:aspect-[16/5]"/>
   <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent"/>
   <span className="absolute inset-0 flex max-w-[68%] flex-col items-start justify-center p-6 sm:p-10 lg:p-12">
    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/60">Monte seu kit</span>
    <span className="mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">Proteção completa<br/>para o seu celular.</span>
    <span className="mt-3 hidden text-sm leading-relaxed text-white/75 sm:block sm:text-base">Capas, películas, carregadores e muito mais,<br/>com o melhor custo-benefício.</span>
    <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#141414] transition group-hover:gap-3">Ver kits <ArrowRight className="h-4 w-4"/></span>
   </span>
  </Link>
 </div></section>
 <section className="relative overflow-hidden bg-ink text-white">
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src="/images/banners/banner-assistencia-tecnica.webp" alt="Técnico consertando celular na bancada" className="absolute inset-0 h-full w-full object-cover object-[72%_center]"/>
  <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10"/>
  <div className="ds-container relative py-24 sm:py-32">
   <div className="max-w-xl">
    <p className="ds-eyebrow ds-eyebrow-light">Assistência técnica</p>
    <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Seu aparelho parou?<br/>A gente ajuda a voltar.</h2>
    <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">Escolha uma unidade demonstrativa, conte o problema e leve o aparelho presencialmente para avaliação. Sem agendamento complexo.</p>
    <Link href="/assistencia" className="btn btn-primary mt-8"><Wrench className="h-5 w-5"/>Solicitar orçamento</Link>
   </div>
  </div>
 </section>
 <section className="bg-white py-16 sm:py-20"><div className="ds-container">
  <div className="offer-banner relative overflow-hidden rounded-special px-8 py-12 text-white sm:px-12">
   <h2 className="max-w-lg font-display text-4xl font-extrabold leading-tight">Fique por dentro das novidades</h2>
   <p className="mt-3 max-w-md text-white/80">Lançamentos de acessórios e dicas de cuidado com o aparelho. Demonstração: nenhum e-mail é enviado.</p>
   <Newsletter/>
   <MapPin className="pointer-events-none absolute bottom-6 right-6 hidden h-32 w-32 text-white/10 md:block" aria-hidden/>
  </div>
 </div></section>
 <section className="bg-ink pb-16 pt-2 text-white sm:pb-20"><div className="ds-container">
  <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-brand to-[#0a2a7a] px-8 py-10 sm:px-12">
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
