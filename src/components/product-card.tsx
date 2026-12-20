
"use client";
import Link from "next/link";
import {Shield,Smartphone,Layers,Eye,Zap,BatteryCharging,Headphones,AudioLines,Cable,Plug,Car,MonitorSmartphone,ShoppingBag,Star} from "lucide-react";
import {money,type Product} from "@/data/products";
import {useCart} from "./cart-context";
const icons:Record<string,React.ElementType>={shield:Shield,smartphone:Smartphone,layers:Layers,eye:Eye,zap:Zap,battery:BatteryCharging,headphones:Headphones,audio:AudioLines,cable:Cable,plug:Plug,car:Car,stand:MonitorSmartphone};
export function ProductVisual({product,large=false}:{product:Product;large?:boolean}){
 const Icon=icons[product.icon]||Smartphone;
 return <div className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${product.hue} ${large?"min-h-[420px]":"aspect-[4/3]"}`} aria-hidden>
  <div className="absolute h-56 w-56 rounded-full border border-blue-500/20"/><div className="absolute h-40 w-40 rounded-full bg-blue-500/10 blur-xl"/>
  <div className="relative grid h-36 w-24 place-items-center rounded-[1.7rem] border border-slate-900/10 bg-white/80 shadow-2xl shadow-blue-900/10 backdrop-blur"><Icon className="h-14 w-14 text-blue-600" strokeWidth={1.4}/><span className="absolute bottom-3 h-1 w-8 rounded bg-slate-300"/></div>
 </div>
}
export default function ProductCard({product}:{product:Product}){
 const {add}=useCart();
 return <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
  <Link href={`/produto/${product.slug}`} className="block"><ProductVisual product={product}/></Link>
  <div className="p-5">
   <div className="flex items-center justify-between gap-3"><span className="text-xs font-bold uppercase tracking-widest text-blue-600">{product.category}</span>{product.badge&&<span className="rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white">{product.badge}</span>}</div>
   <Link href={`/produto/${product.slug}`}><h3 className="mt-3 font-[family-name:var(--font-sora)] text-lg font-bold leading-snug text-slate-950">{product.name}</h3></Link>
   <p className="mt-2 flex items-center gap-1 text-sm text-slate-500"><Star className="h-4 w-4 fill-amber-400 text-amber-400"/>{product.rating.toFixed(1).replace(".",",")} · preço demonstrativo</p>
   <div className="mt-4 flex items-end gap-2">{product.oldPrice&&<span className="text-sm text-slate-400 line-through">{money(product.oldPrice)}</span>}<strong className="text-2xl text-slate-950">{money(product.price)}</strong></div>
   <button onClick={()=>add(product.slug)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"><ShoppingBag className="h-5 w-5"/>Adicionar ao carrinho</button>
  </div>
 </article>
}
