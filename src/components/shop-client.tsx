
"use client";
import {useMemo,useState} from "react";import {Search,SlidersHorizontal} from "lucide-react";
import {categories,products} from "@/data/products";import ProductCard from "./product-card";
export default function ShopClient({compact=false,initialCat="Todos"}:{compact?:boolean;initialCat?:string}){
 const [query,setQuery]=useState("");const [cat,setCat]=useState(categories.includes(initialCat as never)?initialCat:"Todos");
 const filtered=useMemo(()=>products.filter(p=>(cat==="Todos"||p.category===cat)&&(p.name+" "+p.category).toLowerCase().includes(query.toLowerCase())),[query,cat]);
 const shown=compact?filtered.slice(0,8):filtered;
 return <div>
  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
   <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-surface bg-surface px-5 py-3.5 shadow-sm focus-within:border-luminous focus-within:ring-4 focus-within:ring-surface"><Search className="h-5 w-5 shrink-0 text-muted"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar capa, película, carregador, fone..." className="w-full bg-transparent outline-none" aria-label="Buscar produtos"/></label>
   <div className="flex items-center gap-2 overflow-x-auto pb-1"><SlidersHorizontal className="h-5 w-5 shrink-0 text-brand"/>{["Todos",...categories].map(c=><button key={c} onClick={()=>setCat(c)} className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition ${cat===c?"bg-brand text-white":"bg-surface text-textdark hover:bg-surface"}`}>{c}</button>)}</div>
  </div>
  <p className="mt-5 text-sm text-muted">{filtered.length} acessório(s) demonstrativo(s) encontrado(s). Não vendemos celulares.</p>
  {shown.length?<div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{shown.map(p=><ProductCard key={p.slug} product={p}/>)}</div>:<div className="mt-8 rounded-card border border-dashed border-muted p-10 text-center text-muted">Nenhum acessório encontrado. Tente outra busca ou categoria.</div>}
 </div>
}
