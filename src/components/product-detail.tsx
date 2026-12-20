
"use client";import {useState} from "react";import Link from "next/link";import {Check,Minus,Plus,ShieldCheck,ShoppingBag,Truck} from "lucide-react";
import {money,type Product} from "@/data/products";import {useCart} from "./cart-context";import {ProductVisual} from "./product-card";
export default function ProductDetail({product}:{product:Product}){const {add}=useCart();const [qty,setQty]=useState(1);const [added,setAdded]=useState(false);
return <div className="grid gap-10 lg:grid-cols-2"><div className="overflow-hidden rounded-card border border-surface shadow-sm"><ProductVisual product={product} large/></div>
<div><p className="ds-eyebrow">{product.category}</p><h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{product.name}</h1><p className="mt-5 text-lg leading-relaxed text-muted">{product.desc}</p>
<div className="mt-7 flex items-end gap-3">{product.oldPrice&&<span className="text-muted line-through">{money(product.oldPrice)}</span>}<strong className="text-4xl">{money(product.price)}</strong><span className="pb-1 text-sm text-muted">preço demonstrativo</span></div>
<div className="mt-8 flex flex-wrap items-center gap-4"><div className="flex items-center rounded-button border border-muted"><button className="p-3" onClick={()=>setQty(Math.max(1,qty-1))} aria-label="Diminuir quantidade"><Minus/></button><strong className="w-10 text-center">{qty}</strong><button className="p-3" onClick={()=>setQty(qty+1)} aria-label="Aumentar quantidade"><Plus/></button></div>
<button onClick={()=>{add(product.slug,qty);setAdded(true)}} className="btn btn-primary"><ShoppingBag/>Adicionar ao carrinho</button>
{added&&<Link href="/carrinho" className="flex items-center gap-2 font-bold text-brand"><Check/>Ver carrinho</Link>}</div>
<div className="mt-10 grid gap-4 sm:grid-cols-2"><div className="rounded-card bg-surface p-5"><Truck className="text-brand"/><p className="mt-3 font-bold">Entrega no Rio</p><p className="text-sm text-muted">Frete à parte, detalhes a confirmar.</p></div><div className="rounded-card bg-surface p-5"><ShieldCheck className="text-brand"/><p className="mt-3 font-bold">Produto demonstrativo</p><p className="text-sm text-muted">Sem estoque, cobrança ou pedido real.</p></div></div>
</div></div>}
