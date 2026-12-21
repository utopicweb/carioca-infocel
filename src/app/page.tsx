import Link from "next/link";
import {ArrowRight,BatteryCharging,Cable,Headphones,Layers,MapPin,RotateCcw,ShieldCheck,Smartphone,Truck,Wrench,Zap} from "lucide-react";
import Hero from "@/components/Hero";
import {disassemblyPhases} from "@/components/hero-phases";
import ForgeHardwareHero from "@/components/ui/forge-hardware-hero";
import ScrollCamera from "@/components/ScrollCamera";
import ProductCard from "@/components/product-card";
import Newsletter from "@/components/newsletter";
import {products} from "@/data/products";
const benefits:[React.ElementType,string,string][]=[[Truck,"Entrega no Rio","Frete cobrado à parte, a confirmar"],[ShieldCheck,"Compra transparente","Protótipo sem cobrança real"],[Wrench,"Assistência presencial","Avaliação na unidade escolhida"],[RotateCcw,"Retirada na loja","Unidades e horários a confirmar"]];
const cats:[string,React.ElementType,string][]=[["Capas",ShieldCheck,"Proteção com estilo"],["Películas",Layers,"Tela protegida"],["Energia",Zap,"Carga rápida"],["Áudio",Headphones,"Som para todo dia"],["Cabos e adaptadores",Cable,"Conexão sem falha"],["Suportes",Smartphone,"Ângulo perfeito"]];
const services:[React.ElementType,string][]=[[Smartphone,"Tela e display"],[BatteryCharging,"Bateria e carga"],[Zap,"Diagnóstico elétrico"],[ShieldCheck,"Proteção pós-reparo"]];
export default function Home(){
 const featured=products.slice(0,4); const deals=products.filter(p=>p.oldPrice).slice(0,4);
 return <>
 <Hero videoSrc="/videos/hero-exemplo.mp4" phases={disassemblyPhases} showHud={false}/>
 <section className="relative z-30 bg-[linear-gradient(to_bottom,transparent_0,transparent_55px,#F4F6F8_55px,#FFFFFF_100%)] pb-12 pt-px sm:bg-[linear-gradient(to_bottom,transparent_0,transparent_95px,#F4F6F8_95px,#FFFFFF_100%)] sm:pb-16" aria-label="Benefícios da Cariocas Infocel"><div className="ds-container">
  <div className="relative z-30 -mt-14 grid grid-cols-2 overflow-hidden rounded-[32px] border border-[#DCE8FF] bg-white shadow-[0_35px_80px_rgba(16,17,20,0.28)] sm:-mt-24 lg:grid-cols-4">
   {benefits.map(([Icon,t,d],i)=>{const [first,...rest]=t.split(" ");return <div key={t} className={`flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:gap-5 sm:p-10 ${i%2===1?"border-l border-[#E6EEF9]":""} ${i>=2?"border-t border-[#E6EEF9] lg:border-t-0":""} ${i>0?"lg:border-l lg:border-[#E6EEF9]":""}`}><span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#EAF2FF] text-brand sm:h-[72px] sm:w-[72px]"><Icon className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={1.7}/></span><span><strong className="block font-display text-lg font-extrabold leading-tight text-textdark sm:text-[26px]">{first}<br/>{rest.join(" ")}</strong><small className="mt-2 block max-w-[22ch] text-sm leading-relaxed text-muted sm:text-base">{d}</small></span></div>})}
  </div>
  <nav className="mt-8 flex flex-wrap gap-3 sm:mt-10" aria-label="Categorias rápidas">
   {cats.map(([name,Icon],i)=><Link key={name} href={`/loja?cat=${encodeURIComponent(name)}`} className={`inline-flex items-center gap-2.5 rounded-2xl border px-5 py-3.5 font-display text-base font-bold transition hover:-translate-y-0.5 hover:border-brand hover:text-brand sm:px-7 sm:py-4 sm:text-lg ${i===0?"border-brand/50 bg-[#EAF2FF] text-brand":"border-[#DCE8FF] bg-white text-textdark"}`}><Icon className="h-6 w-6 text-brand" strokeWidth={1.7}/>{name}</Link>)}
  </nav>
 </div></section>
 <ForgeHardwareHero/>
 <ScrollCamera title="Nossos serviços." card1Src="/images/servicos/acessorios.webp" card1Alt="Acessórios para celular" card1Label="Acessórios" card2Src="/images/servicos/assistencia.webp" card2Alt="Assistência técnica para celular" card2Label="Assistência" card3Src="/images/servicos/troca-tela.webp" card3Alt="Troca de tela de celular" card3Label="Troca de tela"/>
 <section id="vitrine" className="scroll-mt-28 bg-white"><div className="ds-container py-16 sm:py-20">
  <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="section-title">Acessórios em destaque</h2><p className="mt-2 text-muted">Os queridinhos para proteger, carregar e ouvir. Preços demonstrativos.</p></div><Link href="/loja" className="btn btn-tertiary">Ver todos <ArrowRight className="h-4 w-4"/></Link></div>
  <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featured.map(p=><ProductCard key={p.slug} product={p}/>)}</div>
 </div></section>
 <section className="bg-white pb-16 sm:pb-20"><div className="ds-container">
  <div className="offer-banner relative overflow-hidden rounded-special px-8 py-12 text-white sm:px-12">
   <p className="ds-eyebrow ds-eyebrow-light">Combo demonstrativo</p>
   <h2 className="mt-3 max-w-xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">Capa + película:<br/>proteção completa</h2>
   <p className="mt-4 max-w-md text-white/80">Monte o kit do seu aparelho e veja como a loja funciona. Valores fictícios, sem venda real neste protótipo.</p>
   <Link href="/loja?cat=Capas" className="btn mt-8 bg-white text-brand hover:bg-surface">Ver capas <ArrowRight className="h-4 w-4"/></Link>
   <div className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 gap-4 md:flex" aria-hidden>
    {[ShieldCheck,Layers,Headphones].map((Icon,i)=><span key={i} className={`grid h-36 w-24 place-items-center rounded-special border border-white/25 bg-white/10 backdrop-blur ${i===1?"translate-y-6":"-translate-y-2"}`}><Icon className="h-12 w-12 text-luminous" strokeWidth={1.3}/></span>)}
   </div>
  </div>
 </div></section>
 <section id="categorias" className="scroll-mt-28 bg-surface"><div className="ds-container py-16 sm:py-20">
  <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="section-title">Compre por categoria</h2><p className="mt-2 text-muted">Só acessórios e serviços. Não vendemos celulares.</p></div><Link href="/loja" className="btn btn-tertiary">Loja completa <ArrowRight className="h-4 w-4"/></Link></div>
  <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
   {cats.map(([name,Icon,desc])=><Link key={name} href={`/loja?cat=${encodeURIComponent(name)}`} className="card group flex flex-col items-center px-4 py-8 text-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-surface text-brand transition group-hover:bg-brand group-hover:text-white"><Icon className="h-8 w-8" strokeWidth={1.5}/></span><strong className="mt-4 font-display text-textdark">{name}</strong><small className="mt-1 text-muted">{desc}</small></Link>)}
  </div>
 </div></section>
 <section id="ofertas" className="scroll-mt-28 bg-white"><div className="ds-container py-16 sm:py-20">
  <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="section-title">Ofertas demonstrativas</h2><p className="mt-2 text-muted">Preços de vitrine do protótipo, sujeitos à confirmação oficial.</p></div><Link href="/loja" className="btn btn-tertiary">Ver todas <ArrowRight className="h-4 w-4"/></Link></div>
  <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{deals.map(p=><ProductCard key={p.slug} product={p}/>)}</div>
 </div></section>
 <section className="bg-ink text-white"><div className="ds-container grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
  <div><p className="ds-eyebrow ds-eyebrow-light">Assistência técnica</p><h2 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">Seu aparelho parou?<br/>A gente ajuda a voltar.</h2><p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">Escolha uma unidade demonstrativa, conte o problema e leve o aparelho presencialmente para avaliação. Sem agendamento complexo.</p><Link href="/assistencia" className="btn btn-primary mt-8"><Wrench className="h-5 w-5"/>Solicitar orçamento</Link></div>
  <div className="grid gap-4 sm:grid-cols-2">{services.map(([Icon,label])=><div key={label} className="rounded-card border border-white/10 bg-white/5 p-6"><Icon className="h-8 w-8 text-luminous"/><h3 className="mt-10 font-display font-bold">{label}</h3><p className="mt-2 text-sm text-muted">Serviço demonstrativo, sujeito à avaliação presencial.</p></div>)}</div>
 </div></section>
 <section className="bg-white py-16 sm:py-20"><div className="ds-container">
  <div className="offer-banner relative overflow-hidden rounded-special px-8 py-12 text-white sm:px-12">
   <h2 className="max-w-lg font-display text-4xl font-extrabold leading-tight">Fique por dentro das novidades</h2>
   <p className="mt-3 max-w-md text-white/80">Lançamentos de acessórios e dicas de cuidado com o aparelho. Demonstração: nenhum e-mail é enviado.</p>
   <Newsletter/>
   <MapPin className="pointer-events-none absolute bottom-6 right-6 hidden h-32 w-32 text-white/10 md:block" aria-hidden/>
  </div>
 </div></section>
 </>;
}
