"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Menu,Search,ShoppingBag,X,Wrench} from "lucide-react";
import {useEffect,useState} from "react";
import {useCart} from "./cart-context";
const links=[["Início","/"],["Loja","/loja"],["Assistência","/assistencia"],["Nossas lojas","/lojas"],["Sobre","/sobre"]];
export default function Header(){
 const path=usePathname();const {count}=useCart();
 const [open,setOpen]=useState(false);const [scrolled,setScrolled]=useState(false);
 useEffect(()=>{const on=()=>setScrolled(window.scrollY>24);on();addEventListener("scroll",on,{passive:true});return()=>removeEventListener("scroll",on)},[]);
 // DS: transparente sobre o hero (home, topo), claro na loja e ao rolar
 const dark=path==="/"&&!scrolled&&!open;
 return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${dark?"bg-transparent text-white":"border-b border-surface bg-white/95 text-textdark backdrop-blur-xl"}`}>
  <div className="bg-brand px-4 py-1.5 text-center text-xs font-semibold text-white">Protótipo demonstrativo · produtos e preços fictícios · sem venda real neste site</div>
  <div className="ds-container flex h-16 items-center justify-between">
   <Link href="/" className="flex items-center gap-3" aria-label="Cariocas Infocel - início">
    <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-display font-extrabold text-white">CI</span>
    <span className="leading-none"><strong className="block font-display tracking-tight">CARIOCAS</strong><small className="tracking-widest text-luminous">INFOCEL</small></span>
   </Link>
   <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
    {links.map(([label,href])=><Link key={href} href={href} aria-current={path===href?"page":undefined} className={`text-sm font-semibold transition hover:text-luminous ${path===href?"text-luminous":""}`}>{label}</Link>)}
   </nav>
   <div className="flex items-center gap-2">
    <Link href="/assistencia" className="btn btn-secondary hidden !min-h-11 px-4 text-sm md:inline-flex"><Wrench className="h-5 w-5"/>Orçamento</Link>
    <Link href="/loja" aria-label="Buscar acessórios" className={`hidden h-11 w-11 place-items-center rounded-full transition hover:bg-brand hover:text-white sm:grid ${dark?"bg-white/10":"bg-surface"}`}><Search className="h-5 w-5"/></Link>
    <Link href="/carrinho" className={`relative grid h-11 w-11 place-items-center rounded-full transition hover:bg-brand hover:text-white ${dark?"bg-white/10":"bg-surface"}`} aria-label={`Carrinho com ${count} itens`}>
     <ShoppingBag className="h-5 w-5"/>
     {count>0&&<span className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-luminous px-1 text-xs font-extrabold text-white">{count}</span>}
    </Link>
    <button className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${dark?"bg-white/10":"bg-surface"}`} onClick={()=>setOpen(!open)} aria-label={open?"Fechar menu":"Abrir menu"} aria-expanded={open}>{open?<X className="h-6 w-6"/>:<Menu className="h-6 w-6"/>}</button>
   </div>
  </div>
  {open&&<nav className="border-t border-surface bg-white px-4 py-4 text-textdark lg:hidden" aria-label="Menu móvel">
   {links.map(([label,href])=><Link key={href} onClick={()=>setOpen(false)} href={href} className="block rounded-button px-3 py-3 font-semibold hover:bg-surface">{label}</Link>)}
  </nav>}
 </header>
}
