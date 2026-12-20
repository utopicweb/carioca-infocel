
"use client";
import {useMemo,useState} from "react";import {Search,SlidersHorizontal} from "lucide-react";
import {categories,products} from "@/data/products";import ProductCard from "./product-card";
export default function ShopClient({compact=false}:{compact?:boolean}){
 const [query,setQuery]=useState("");const [cat,setCat]=useState("Todos");
 const filtered=useMemo(()=>products.filter(p=>(cat==="Todos"||p.category===cat)&&(p.name+" "+p.category).toLowerCase().includes(query.toLowerCase())),[query,cat]);
 const shown=compact?filtered.slice(0,8):filtered;
 return <div>
  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
   <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-slate-300 bg-white px-5 py-3.5 shadow-sm focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100"><Search className="h-5 w-5 shrink-0 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar capa, película, carregador, fone..." className="w-full bg-transparent outline-none" aria-label="Buscar produtos"/></label>
   <div className="flex items-center gap-2 overflow-x-auto pb-1"><SlidersHorizontal className="h-5 w-5 shrink-0 text-blue-600"/>{["Todos",...categories].map(c=><button key={c} onClick={()=>setCat(c)} className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition ${cat===c?"bg-blue-600 text-white":"bg-slate-100 text-slate-700 hover:bg-blue-50"}`}>{c}</button>)}</div>
  </div>
  <p className="mt-5 text-sm text-slate-500">{filtered.length} acessório(s) demonstrativo(s) encontrado(s). Não vendemos celulares.</p>
  {shown.length?<div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{shown.map(p=><ProductCard key={p.slug} product={p}/>)}</div>:<div className="mt-8 rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500">Nenhum acessório encontrado. Tente outra busca ou categoria.</div>}
 </div>
}
