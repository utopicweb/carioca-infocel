
import {notFound} from "next/navigation";import {products} from "@/data/products";import ProductDetail from "@/components/product-detail";import ProductCard from "@/components/product-card";
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default async function Produto({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(p=>p.slug===slug);if(!product)notFound();
const related=products.filter(p=>p.category===product.category&&p.slug!==slug).slice(0,3);
return <section className="bg-white pt-36"><div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"><ProductDetail product={product}/>{related.length>0&&<><h2 className="mb-6 mt-20 font-[family-name:var(--font-sora)] text-3xl font-extrabold">Você também pode gostar</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map(p=><ProductCard key={p.slug} product={p}/>)}</div></>}</div></section>}
