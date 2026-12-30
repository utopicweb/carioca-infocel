import Link from "next/link";
import {ArrowRight,Cable,Headphones,AtSign,Layers,MapPin,MonitorSmartphone,Plug,ShieldCheck,Smartphone,Wrench} from "lucide-react";
import Hero from "@/components/Hero";
import {disassemblyPhases} from "@/components/hero-phases";
import ForgeHardwareHero from "@/components/ui/forge-hardware-hero";
import CinematicKitTransition from "@/components/cinematic-kit-transition";
import MarqueeBand from "@/components/marquee-band";
import CategoryShop from "@/components/category-shop";
import ScrollCamera from "@/components/ScrollCamera";
import ProductCard from "@/components/product-card";
import {products} from "@/data/products";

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
 {/* Categorias logo abaixo do Monte seu kit, no padrão da referência Shop By Category. */}
 <CategoryShop/>
  <MarqueeBand/>
 <ScrollCamera title="Nossos serviços." card1Src="/images/servicos/acessorios.webp" card1Alt="Acessórios para celular" card1Label="Acessórios" card2Src="/images/servicos/assistencia.webp" card2Alt="Assistência técnica para celular" card2Label="Assistência" card3Src="/images/servicos/troca-tela.webp" card3Alt="Troca de tela de celular" card3Label="Troca de tela"/>
 {/* Acessórios em destaque (referência) */}
 <section id="vitrine" className="scroll-mt-28 bg-white"><div className="ds-container py-12 sm:py-20">
  <p className="ds-eyebrow">Nossos produtos</p>
  <div className="mt-2 flex flex-wrap items-end justify-between gap-4"><div><h2 className="section-title">Acessórios em destaque</h2><p className="mt-2 text-muted">Qualidade, estilo e proteção para o seu dia a dia.</p></div><Link href="/loja" className="inline-flex items-center gap-1.5 font-bold text-brand hover:underline">Ver todos <ArrowRight className="h-4 w-4"/></Link></div>
  <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-4">{featured.map(p=><ProductCard key={p.slug} product={p}/>)}</div>
  {/* Banner Proteção completa (referência) */}
  <Link href="/loja" id="ofertas" className="group relative mt-8 block sm:mt-10 scroll-mt-28 overflow-hidden rounded-[20px] bg-ink text-white" aria-label="Proteção completa para o seu celular — ver kits">
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src="/images/banners/banner-campanha-oferta.webp" alt="" className="aspect-[4/5] min-h-[340px] w-full object-cover object-[78%_center] transition duration-700 group-hover:scale-[1.02] min-[430px]:aspect-[16/10] sm:aspect-[16/5] sm:min-h-[340px] sm:object-[72%_center]"/>
   <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 sm:bg-gradient-to-r sm:from-black/85 sm:via-black/45 sm:to-transparent"/>
   <span className="absolute inset-0 flex max-w-[92%] flex-col items-start justify-end p-5 pb-6 sm:max-w-[68%] sm:justify-center sm:p-10 lg:p-12">
    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/60">Monte seu kit</span>
    <span className="mt-2.5 font-display text-[1.65rem] font-extrabold leading-[1.05] tracking-tight sm:mt-3 sm:text-5xl">Proteção completa<br/>para o seu celular.</span>
    <span className="mt-2.5 max-w-[16rem] text-[13px] leading-relaxed text-white/85 sm:mt-3 sm:max-w-none sm:text-base">Capas, películas, carregadores e muito mais,<br/>com o melhor custo-benefício.</span>
    <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#141414] transition group-hover:gap-3">Ver kits <ArrowRight className="h-4 w-4"/></span>
   </span>
  </Link>
 </div></section>
 {/* Assistência (referência) */}
 <section className="relative overflow-hidden bg-ink text-white">
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src="/images/banners/banner-assistencia-tecnica.webp" alt="Técnico consertando celular na bancada" className="absolute inset-0 h-full w-full object-cover object-[68%_center] sm:object-[72%_center]"/>
  <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/25 sm:via-black/60 sm:to-black/10"/>
  <div className="ds-container relative py-16 sm:py-32">
   <div className="max-w-xl">
    <p className="ds-eyebrow ds-eyebrow-light">Assistência técnica</p>
    <h2 className="mt-3 font-display text-[2rem] font-extrabold leading-[1.06] min-[430px]:text-4xl tracking-tight sm:text-5xl lg:text-6xl">Seu aparelho<br/>como novo de novo.</h2>
    <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/85 sm:mt-5 sm:text-lg">Serviço técnico especializado para smartphones e acessórios. Avaliação presencial, sem agendamento complexo.</p>
    <Link href="/assistencia" className="btn btn-primary mt-7 w-full sm:mt-8 sm:w-auto"><Wrench className="h-5 w-5"/>Solicitar orçamento</Link>
   </div>
  </div>
 </section>
 {/* Apresentação da empresa (padrão da seção Sobre da Way), fundo escuro igual ao footer */}
 <section id="sobre" className="flex min-h-[100svh] scroll-mt-28 items-center bg-[#070B14] py-16 text-white sm:py-20 lg:py-16"><div className="ds-container grid w-full items-stretch gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-20">
  <div className="flex flex-col justify-center">
   <p className="ds-eyebrow ds-eyebrow-light">Sobre a Cariocas Infocel</p>
   <h2 className="mt-4 max-w-[720px] font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Acessórios e assistência, perto de você.</h2>
   <p className="mt-7 max-w-[660px] text-base leading-relaxed text-white/70 sm:text-xl">A Cariocas Infocel é uma loja de acessórios para celulares e assistência técnica no Rio de Janeiro. Nosso foco é um só: cuidar do seu aparelho, com capas, películas, energia, áudio e o conserto que ele precisa, com atendimento de verdade.</p>
   <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
    {([[ShieldCheck,"Proteção","CAPAS E PELÍCULAS"],[Wrench,"Assistência","TÉCNICA ESPECIALIZADA"],[MapPin,"RJ","RIO DE JANEIRO"],[AtSign,"@cariocasinfocel","SIGA A LOJA"]] as [React.ElementType,string,string][]).map(([Icon,big,small])=><div key={small} className="relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-[22px] border border-white/10 bg-white/[.03] p-6 text-left transition duration-300 hover:border-brand/70 hover:shadow-[0_0_36px_rgb(23_105_255/.3)] sm:min-h-[248px] sm:p-5"><span aria-hidden className="absolute left-6 top-0 h-[4px] w-9 rounded-b bg-luminous sm:left-5"/><Icon className="mb-auto h-11 w-11 text-luminous"/><b className="mt-8 font-display text-lg font-extrabold leading-[1.15] tracking-tight sm:text-[1.05rem]">{big==="@cariocasinfocel" ? <>@cariocas<wbr/>infocel</> : big}</b><small className="mt-2.5 text-xs font-bold uppercase leading-relaxed tracking-[.12em] text-white/60">{small}</small></div>)}
   </div>
  </div>
  <div className="flex min-h-[560px] flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#050D1D] sm:min-h-[640px] lg:min-h-[680px]">
   {/* Foto retrato inteira com object-contain: letreiro e pessoa sem corte;
       o fundo desfocado é a mesma foto só pra preencher as laterais. */}
   <div className="relative h-[460px] w-full shrink-0 overflow-hidden bg-black sm:h-[520px] lg:h-[500px]">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/brand/fachada-cariocas-infocel.webp" alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-2xl"/>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/brand/fachada-cariocas-infocel.webp" alt="Fachada da Cariocas Infocel com homem de camiseta branca em frente à loja" className="relative h-full w-full object-contain"/>
   </div>
   <div className="flex flex-1 flex-col items-center justify-center bg-[radial-gradient(75%_100%_at_50%_0%,rgb(23_105_255/.22),transparent_70%)] px-6 py-7 text-center">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/logo-cariocas-infocel.png" alt="Logo Cariocas Infocel" className="h-24 w-24 rounded-full object-cover ring-2 ring-luminous/70 sm:h-28 sm:w-28"/>
    <p className="mt-5 font-display text-xl font-extrabold tracking-tight sm:text-2xl">@cariocasinfocel</p>
    <p className="mt-2 text-[11px] font-bold uppercase tracking-[.22em] text-white/65 sm:text-xs">Acessórios&nbsp;&nbsp;•&nbsp;&nbsp;Assistência técnica</p>
   </div>
  </div>
 </div></section>
 </>;
}
