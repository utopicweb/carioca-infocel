"use client";
import Link from "next/link";
import {useState} from "react";
import {Shield,Smartphone,Layers,Eye,Zap,BatteryCharging,Headphones,AudioLines,Cable,Plug,Car,MonitorSmartphone,ShoppingBag,Star,Heart,Check} from "lucide-react";
import {money,type Product} from "@/data/products";
import {useCart} from "./cart-context";
const icons:Record<string,React.ElementType>={shield:Shield,smartphone:Smartphone,layers:Layers,eye:Eye,zap:Zap,battery:BatteryCharging,headphones:Headphones,audio:AudioLines,cable:Cable,plug:Plug,car:Car,stand:MonitorSmartphone};
export function ProductVisual({product,large=false}:{product:Product;large?:boolean}){
 const Icon=icons[product.icon]||Smartphone;
 return <div className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${product.hue} ${large?"min-h-[420px]":"aspect-[4/3]"}`} aria-hidden>
  <div className="absolute h-56 w-56 rounded-full border border-luminous/25"/><div className="absolute h-40 w-40 rounded-full bg-luminous/15 blur-2xl"/>
  <div className="relative grid h-36 w-24 place-items-center rounded-special border border-textdark/10 bg-white shadow-2xl shadow-brand/10 transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.03]"><Icon className="h-14 w-14 text-brand" strokeWidth={1.3}/><span className="absolute bottom-3 h-1 w-8 rounded-full bg-muted"/></div>
 </div>
}
export default function ProductCard({product}:{product:Product}){
 const {add}=useCart(); const [fav,setFav]=useState(false); const [added,setAdded]=useState(false);
 const off=product.oldPrice?Math.round((1-product.price/product.oldPrice)*100):0;
 return <article className="card group relative flex flex-col overflow-hidden">
  <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
   {product.badge&&<span className="pill bg-brand text-white">{product.badge}</span>}
   {off>0&&<span className="pill bg-ink text-white">-{off}% demo</span>}
  </div>
  <button onClick={()=>setFav(!fav)} aria-label={fav?"Remover dos favoritos":"Favoritar"} aria-pressed={fav} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm transition hover:scale-105">
   <Heart className={`h-4.5 w-4.5 ${fav?"fill-brand text-brand":"text-muted"}`}/>
  </button>
  <Link href={`/produto/${product.slug}`} className="block"><ProductVisual product={product}/></Link>
  <div className="flex flex-1 flex-col p-5">
   <span className="text-xs font-bold uppercase tracking-widest text-brand">{product.category}</span>
   <Link href={`/produto/${product.slug}`}><h3 className="mt-2 font-display text-base font-bold leading-snug text-textdark">{product.name}</h3></Link>
   <p className="mt-1.5 flex items-center gap-1 text-sm text-muted"><Star className="h-4 w-4 fill-luminous text-luminous"/>{product.rating.toFixed(1).replace(".",",")} <span aria-hidden>·</span> demonstrativo</p>
   <div className="mt-3 flex items-end gap-2">{product.oldPrice&&<span className="pb-0.5 text-sm text-muted line-through">{money(product.oldPrice)}</span>}<strong className="font-display text-xl text-textdark">{money(product.price)}</strong></div>
   <button onClick={()=>{add(product.slug);setAdded(true);setTimeout(()=>setAdded(false),1600)}} className="btn btn-primary mt-4 w-full !min-h-11 text-sm">
    {added?<><Check className="h-4 w-4"/>Adicionado</>:<><ShoppingBag className="h-4 w-4"/>Adicionar ao carrinho</>}
   </button>
  </div>
 </article>
}
