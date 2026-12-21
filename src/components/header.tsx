"use client";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ChevronDown,Heart,Menu,Search,ShoppingCart,UserRound,X} from "lucide-react";
import {useEffect,useState} from "react";
import {useCart} from "./cart-context";

// Menu no padrão da referência: logo à esquerda, navegação no centro,
// busca / favoritos / carrinho / avatar à direita, barra clara arredondada.
// Na hero (home, topo) a barra fica transparente; ao rolar ou nas outras
// páginas ela vira a barra branca da foto.
const links:[string,string,boolean][]=[
 ["Início","/",false],
 ["Loja","/loja",true],
 ["Categorias","/#categorias",true],
 ["Ofertas","/#ofertas",false],
 ["Sobre","/sobre",false],
];
const mobileLinks:[string,string][]=[
 ["Início","/"],["Loja","/loja"],["Categorias","/#categorias"],["Ofertas","/#ofertas"],
 ["Assistência técnica","/assistencia"],["Nossas lojas","/lojas"],["Sobre","/sobre"],
];

export default function Header(){
 const path=usePathname();const {count}=useCart();
 const [open,setOpen]=useState(false);const [pastHero,setPastHero]=useState(false);
 // Transparente sobre as duas heros (kit + frame a frame, id="hero"); barra branca só depois.
 useEffect(()=>{const on=()=>{const el=document.getElementById("hero");setPastHero(el?el.getBoundingClientRect().bottom<=96:window.scrollY>24)};on();addEventListener("scroll",on,{passive:true});addEventListener("resize",on);return()=>{removeEventListener("scroll",on);removeEventListener("resize",on)}},[path]);
 useEffect(()=>{setOpen(false)},[path]);
 const hero=path==="/"&&!pastHero&&!open;
 const iconBtn=`relative grid h-10 w-10 shrink-0 place-items-center rounded-full transition hover:text-brand ${hero?"text-white hover:bg-white/10":"text-textdark hover:bg-surface"}`;
 return <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
  <div className={`relative mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 rounded-2xl px-3 sm:h-16 sm:gap-3 transition-all duration-300 sm:px-6 ${hero?"border border-transparent bg-transparent text-white shadow-none":"border border-surface bg-white/95 text-textdark shadow-[0_10px_35px_rgb(16_17_20/0.10)] backdrop-blur-xl"}`}>
   <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Cariocas Infocel - início">
    <Image src="/images/logo-cariocas-infocel.png" alt="" width={150} height={150} className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-white/40 sm:h-10 sm:w-10"/>
    <span className={`font-display whitespace-nowrap text-[15px] font-extrabold tracking-tight min-[400px]:text-lg ${hero?"text-white":"text-textdark"}`}>Cariocas<span className="text-brand"> Infocel</span></span>
   </Link>
   <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex xl:gap-9" aria-label="Navegação principal">
    {links.map(([label,href,chevron])=>{
     const active=href==="/"?path==="/":path===href;
     return <Link key={label} href={href} aria-current={active?"page":undefined}
      className={`relative flex items-center gap-1 py-2 text-sm font-semibold transition hover:text-brand ${active?"text-brand":""}`}>
      {label}{chevron&&<ChevronDown className="h-3.5 w-3.5" aria-hidden/>}
      {active&&<span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand" aria-hidden/>}
     </Link>})}
   </nav>
   <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
    <Link href="/loja" aria-label="Buscar acessórios" className={`${iconBtn} max-[359px]:hidden`}><Search className="h-5 w-5"/></Link>
    <Link href="/loja" aria-label="Favoritos" className={`${iconBtn} hidden sm:grid`}><Heart className="h-5 w-5"/></Link>
    <Link href="/carrinho" aria-label={`Carrinho com ${count} itens`} className={iconBtn}>
     <ShoppingCart className="h-5 w-5"/>
     {count>0&&<span className="absolute right-0.5 top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-brand px-1 text-[10px] font-extrabold leading-none text-white">{count}</span>}
    </Link>
    <Link href="/sobre" aria-label="Sobre a Cariocas Infocel" className="ml-1 hidden h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-luminous to-brand text-white ring-2 ring-white/70 transition hover:scale-105 sm:grid">
     <UserRound className="h-5 w-5"/>
    </Link>
    <button className={`${iconBtn} lg:hidden`} onClick={()=>setOpen(!open)} aria-label={open?"Fechar menu":"Abrir menu"} aria-expanded={open}>
     {open?<X className="h-6 w-6"/>:<Menu className="h-6 w-6"/>}
    </button>
   </div>
  </div>
  {open&&<nav className="mx-auto mt-2 max-w-[1440px] rounded-2xl border border-surface bg-white p-3 text-textdark shadow-[0_18px_45px_rgb(16_17_20/0.16)] lg:hidden" aria-label="Menu móvel">
   {mobileLinks.map(([label,href])=><Link key={label} onClick={()=>setOpen(false)} href={href}
    className={`block rounded-xl px-4 py-3 font-semibold transition hover:bg-surface hover:text-brand ${path===href?"text-brand":""}`}>{label}</Link>)}
  </nav>}
 </header>
}
