
"use client";
import {createContext,useContext,useEffect,useMemo,useState} from "react";
import {products,type Product} from "@/data/products";
export type CartItem={slug:string;qty:number};
type Ctx={items:CartItem[];add:(slug:string,qty?:number)=>void;remove:(slug:string)=>void;setQty:(slug:string,qty:number)=>void;clear:()=>void;count:number;subtotal:number;detailed:{product:Product;qty:number}[]};
const CartContext=createContext<Ctx|null>(null);
export function CartProvider({children}:{children:React.ReactNode}){
 const [items,setItems]=useState<CartItem[]>([]);
 useEffect(()=>{try{const raw=localStorage.getItem("cariocas-cart");if(raw)setItems(JSON.parse(raw))}catch{}},[]);
 useEffect(()=>{localStorage.setItem("cariocas-cart",JSON.stringify(items))},[items]);
 const value=useMemo<Ctx>(()=>{
  const detailed=items.map(i=>({product:products.find(p=>p.slug===i.slug)!,qty:i.qty})).filter(i=>i.product);
  return {items,detailed,count:items.reduce((a,i)=>a+i.qty,0),subtotal:detailed.reduce((a,i)=>a+i.product.price*i.qty,0),
   add:(slug,qty=1)=>setItems(prev=>{const f=prev.find(i=>i.slug===slug);return f?prev.map(i=>i.slug===slug?{...i,qty:i.qty+qty}:i):[...prev,{slug,qty}]}),
   remove:slug=>setItems(prev=>prev.filter(i=>i.slug!==slug)),
   setQty:(slug,qty)=>setItems(prev=>qty<1?prev.filter(i=>i.slug!==slug):prev.map(i=>i.slug===slug?{...i,qty}:i)),
   clear:()=>setItems([])};
 },[items]);
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export function useCart(){const c=useContext(CartContext);if(!c)throw new Error("useCart fora do provider");return c}
