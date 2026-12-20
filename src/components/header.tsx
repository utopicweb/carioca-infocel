
"use client";
import Link from "next/link";import {usePathname} from "next/navigation";import {Menu,ShoppingBag,X,Wrench} from "lucide-react";import {useState} from "react";import {useCart} from "./cart-context";
const links=[["Início","/"],["Loja","/loja"],["Assistência","/assistencia"],["Nossas lojas","/lojas"],["Sobre","/sobre"]];
export default function Header(){
 const path=usePathname();const {count}=useCart();const [open,setOpen]=useState(false);
 return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/85 text-white backdrop-blur-xl">
  <div className="bg-blue-600 px-4 py-1.5 text-center text-xs font-semibold">Protótipo demonstrativo · produtos e preços fictícios · sem venda real neste site</div>
  <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
   <Link href="/" className="flex items-center gap-3" aria-label="Cariocas Infocel - início"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-600 font-[family-name:var(--font-sora)] font-extrabold">CI</span><span className="leading-none"><strong className="block font-[family-name:var(--font-sora)] tracking-tight">CARIOCAS</strong><small className="tracking-[.35em] text-blue-300">INFOCEL</small></span></Link>
   <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">{links.map(([label,href])=><Link key={href} href={href} className={`text-sm font-semibold transition hover:text-blue-300 ${path===href?"text-blue-300":"text-slate-200"}`}>{label}</Link>)}</nav>
   <div className="flex items-center gap-2">
    <Link href="/assistencia" className="hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold hover:border-blue-400 md:flex"><Wrench className="h-4 w-4"/>Orçamento</Link>
    <Link href="/carrinho" className="relative grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-blue-600" aria-label={`Carrinho com ${count} itens`}><ShoppingBag className="h-5 w-5"/>{count>0&&<span className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-blue-500 px-1 text-xs font-extrabold">{count}</span>}</Link>
    <button className="grid h-11 w-11 place-items-center rounded-full bg-white/10 lg:hidden" onClick={()=>setOpen(!open)} aria-label="Abrir menu">{open?<X/>:<Menu/>}</button>
   </div>
  </div>
  {open&&<nav className="border-t border-white/10 px-4 py-4 lg:hidden">{links.map(([label,href])=><Link key={href} onClick={()=>setOpen(false)} href={href} className="block rounded-xl px-3 py-3 font-semibold hover:bg-white/10">{label}</Link>)}</nav>}
 </header>
}
