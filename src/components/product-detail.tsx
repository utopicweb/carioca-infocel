"use client";
import {useState} from "react";import Link from "next/link";
import {Check,ChevronRight,Heart,Minus,Plus,RotateCcw,ShieldCheck,ShoppingBag,Star,Truck} from "lucide-react";
import {money,type Product} from "@/data/products";import {useCart} from "./cart-context";import {ProductVisual} from "./product-card";
export default function ProductDetail({product}:{product:Product}){
 const {add}=useCart();const [qty,setQty]=useState(1);const [added,setAdded]=useState(false);const [fav,setFav]=useState(false);const [tone,setTone]=useState(0);
 const tones=["bg-ink","bg-brand","bg-muted","bg-surface"];
 return <div>
  <nav aria-label="Trilha" className="mb-8 flex flex-wrap items-center gap-1 text-sm text-muted">
   <Link href="/" className="hover:text-brand">Início</Link><ChevronRight className="h-4 w-4"/>
   <Link href="/loja" className="hover:text-brand">Loja</Link><ChevronRight className="h-4 w-4"/>
   <Link href={`/loja?cat=${encodeURIComponent(product.category)}`} className="hover:text-brand">{product.category}</Link><ChevronRight className="h-4 w-4"/>
   <span className="font-semibold text-textdark">{product.name}</span>
  </nav>
  <div className="grid gap-10 lg:grid-cols-2">
   <div className="flex gap-4">
    <div className="hidden flex-col gap-3 sm:flex" aria-hidden>
     {[0,1,2].map(i=><span key={i} className={`grid h-16 w-16 place-items-center rounded-card border ${i===0?"border-brand":"border-surface"} bg-surface`}><span className="h-8 w-5 rounded-md bg-white shadow-sm"/></span>)}
    </div>
    <div className="group relative flex-1 overflow-hidden rounded-special border border-surface shadow-sm">
     {product.badge&&<span className="pill absolute left-4 top-4 z-10 bg-brand text-white">{product.badge}</span>}
     <ProductVisual product={product} large/>
    </div>
   </div>
   <div>
    <p className="ds-eyebrow">{product.category}</p>
    <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-textdark sm:text-5xl">{product.name}</h1>
    <p className="mt-3 flex items-center gap-1.5 text-sm text-muted"><Star className="h-4 w-4 fill-luminous text-luminous"/><strong className="text-textdark">{product.rating.toFixed(1).replace(".",",")}</strong> · produto demonstrativo</p>
    <p className="mt-5 text-lg leading-relaxed text-muted">{product.desc}</p>
    <div className="mt-7 flex items-end gap-3">{product.oldPrice&&<span className="pb-1 text-muted line-through">{money(product.oldPrice)}</span>}<strong className="font-display text-4xl text-textdark">{money(product.price)}</strong><span className="pb-1 text-sm text-muted">preço demonstrativo</span></div>
    <div className="mt-7"><p className="text-sm font-bold text-textdark">Cor demonstrativa</p>
     <div className="mt-3 flex gap-2">{tones.map((t,i)=><button key={t} onClick={()=>setTone(i)} aria-label={`Cor demonstrativa ${i+1}`} aria-pressed={tone===i} className={`h-9 w-9 rounded-full ${t} ring-2 ring-offset-2 ${tone===i?"ring-brand":"ring-surface"}`}/>)}</div>
    </div>
    <div className="mt-8 flex flex-wrap items-center gap-3">
     <div className="flex items-center rounded-full border border-surface bg-surface">
      <button className="p-3" onClick={()=>setQty(Math.max(1,qty-1))} aria-label="Diminuir quantidade"><Minus className="h-4 w-4"/></button>
      <strong className="w-8 text-center">{qty}</strong>
      <button className="p-3" onClick={()=>setQty(qty+1)} aria-label="Aumentar quantidade"><Plus className="h-4 w-4"/></button>
     </div>
     <button onClick={()=>{add(product.slug,qty);setAdded(true)}} className="btn btn-primary flex-1 sm:flex-none sm:px-10"><ShoppingBag className="h-5 w-5"/>Adicionar ao carrinho</button>
     <button onClick={()=>setFav(!fav)} aria-label="Favoritar" aria-pressed={fav} className="grid h-12 w-12 place-items-center rounded-full border border-surface bg-white"><Heart className={`h-5 w-5 ${fav?"fill-brand text-brand":"text-muted"}`}/></button>
     {added&&<Link href="/carrinho" className="flex items-center gap-2 font-bold text-brand"><Check className="h-5 w-5"/>Ver carrinho</Link>}
    </div>
    <div className="mt-10 grid gap-4 sm:grid-cols-3">
     {([[Truck,"Entrega no Rio","Frete à parte, a confirmar"],[RotateCcw,"Retirada","Unidade a confirmar"],[ShieldCheck,"Demonstrativo","Sem cobrança real"]] as [React.ElementType,string,string][]).map(([Icon,t,d])=>
      <div key={t} className="rounded-card bg-surface p-5"><Icon className="h-6 w-6 text-brand"/><p className="mt-3 font-display font-bold text-textdark">{t}</p><p className="text-sm text-muted">{d}</p></div>)}
    </div>
   </div>
  </div>
 </div>
}
