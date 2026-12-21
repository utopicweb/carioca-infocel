"use client";
import Link from "next/link";
import {useState} from "react";
import {Shield,Smartphone,Layers,Eye,Zap,BatteryCharging,Headphones,AudioLines,Cable,Plug,Car,MonitorSmartphone,ShoppingBag,Star,Heart,Check} from "lucide-react";
import {money,type Product} from "@/data/products";
import {useCart} from "./cart-context";
const icons:Record<string,React.ElementType>={shield:Shield,smartphone:Smartphone,layers:Layers,eye:Eye,zap:Zap,battery:BatteryCharging,headphones:Headphones,audio:AudioLines,cable:Cable,plug:Plug,car:Car,stand:MonitorSmartphone};
export function ProductVisual({product,large=false}:{product:Product;large?:boolean}){
 return <div className={`relative overflow-hidden bg-[#141414] ${large?"min-h-[420px]":"aspect-[4/3]"}`}>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src={`/images/produtos/${product.slug}.webp`} alt={product.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"/>
 </div>
}
export default function ProductCard({product}:{product:Product}){
 const {add}=useCart(); const [fav,setFav]=useState(false); const [added,setAdded]=useState(false);
 const off=product.oldPrice?Math.round((1-product.price/product.oldPrice)*100):0;
 return <article className="card group relative flex flex-col overflow-hidden">
  <div className="absolute left-2 top-2 z-10 flex flex-col items-start gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
   {product.badge&&<span className="pill bg-brand text-white">{product.badge}</span>}
   {off>0&&<span className="pill bg-ink text-white">-{off}% demo</span>}
  </div>
  <button onClick={()=>setFav(!fav)} aria-label={fav?"Remover dos favoritos":"Favoritar"} aria-pressed={fav} className="absolute right-2 top-2 z-10 grid h-8 w-8 sm:right-3 sm:top-3 sm:h-9 sm:w-9 place-items-center rounded-full bg-white shadow-sm transition hover:scale-105">
   <Heart className={`h-4.5 w-4.5 ${fav?"fill-brand text-brand":"text-muted"}`}/>
  </button>
  <Link href={`/produto/${product.slug}`} className="block"><ProductVisual product={product}/></Link>
  <div className="flex flex-1 flex-col p-3.5 sm:p-5">
   <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand sm:text-xs sm:tracking-widest">{product.category}</span>
   <Link href={`/produto/${product.slug}`}><h3 className="mt-1.5 font-display text-[13px] font-bold leading-snug text-textdark sm:mt-2 sm:text-base">{product.name}</h3></Link>
   <p className="mt-1 flex items-center gap-1 text-xs text-muted sm:mt-1.5 sm:text-sm"><Star className="h-4 w-4 fill-luminous text-luminous"/>{product.rating.toFixed(1).replace(".",",")} <span aria-hidden>·</span> demonstrativo</p>
   <div className="mt-2.5 flex flex-wrap items-end gap-x-1.5 gap-y-0 sm:mt-3 sm:gap-2">{product.oldPrice&&<span className="pb-0.5 text-xs text-muted line-through sm:text-sm">{money(product.oldPrice)}</span>}<strong className="font-display text-base text-textdark sm:text-xl">{money(product.price)}</strong></div>
   <button onClick={()=>{add(product.slug);setAdded(true);setTimeout(()=>setAdded(false),1600)}} className="btn btn-primary mt-3 w-full px-2 !min-h-11 text-xs sm:mt-4 sm:text-sm">
    {added?<><Check className="h-4 w-4"/>Adicionado</>:<><ShoppingBag className="h-4 w-4 shrink-0"/><span className="sm:hidden">Adicionar</span><span className="hidden sm:inline">Adicionar ao carrinho</span></>}
   </button>
  </div>
 </article>
}
