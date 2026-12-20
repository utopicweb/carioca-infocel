
"use client";
import Link from "next/link";
import {Shield,Smartphone,Layers,Eye,Zap,BatteryCharging,Headphones,AudioLines,Cable,Plug,Car,MonitorSmartphone,ShoppingBag,Star} from "lucide-react";
import {money,type Product} from "@/data/products";
import {useCart} from "./cart-context";
const icons:Record<string,React.ElementType>={shield:Shield,smartphone:Smartphone,layers:Layers,eye:Eye,zap:Zap,battery:BatteryCharging,headphones:Headphones,audio:AudioLines,cable:Cable,plug:Plug,car:Car,stand:MonitorSmartphone};
export function ProductVisual({product,large=false}:{product:Product;large?:boolean}){
 const Icon=icons[product.icon]||Smartphone;
 return <div className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${product.hue} ${large?"min-h-[420px]":"aspect-[4/3]"}`} aria-hidden>
  <div className="absolute h-56 w-56 rounded-button border border-luminous/20"/><div className="absolute h-40 w-40 rounded-button bg-luminous/10 blur-xl"/>
  <div className="relative grid h-36 w-24 place-items-center rounded-special border border-textdark/10 bg-white/80 shadow-2xl shadow-brand/10 backdrop-blur"><Icon className="h-14 w-14 text-brand" strokeWidth={1.4}/><span className="absolute bottom-3 h-1 w-8 rounded bg-muted"/></div>
 </div>
}
export default function ProductCard({product}:{product:Product}){
 const {add}=useCart();
 return <article className="card group overflow-hidden">
  <Link href={`/produto/${product.slug}`} className="block"><ProductVisual product={product}/></Link>
  <div className="p-5">
   <div className="flex items-center justify-between gap-3"><span className="text-xs font-bold uppercase tracking-widest text-brand">{product.category}</span>{product.badge&&<span className="btn btn-primary w-full">{product.badge}</span>}</div>
   <Link href={`/produto/${product.slug}`}><h3 className="mt-3 font-display text-lg font-bold leading-snug text-textdark">{product.name}</h3></Link>
   <p className="mt-2 flex items-center gap-1 text-sm text-muted"><Star className="h-4 w-4 fill-luminous text-luminous"/>{product.rating.toFixed(1).replace(".",",")} · preço demonstrativo</p>
   <div className="mt-4 flex items-end gap-2">{product.oldPrice&&<span className="text-sm text-muted line-through">{money(product.oldPrice)}</span>}<strong className="text-2xl text-textdark">{money(product.price)}</strong></div>
   <button onClick={()=>add(product.slug)} className="btn btn-primary w-full"><ShoppingBag className="h-5 w-5"/>Adicionar ao carrinho</button>
  </div>
 </article>
}
