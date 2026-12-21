import ShopClient from "@/components/shop-client";
export default async function Loja({searchParams}:{searchParams:Promise<{cat?:string}>}){
 const {cat}=await searchParams;
 return <section className="bg-white pt-36"><div className="ds-container pb-20">
  <p className="ds-eyebrow">Loja</p>
  <h1 className="section-title mt-3 !text-5xl">Acessórios para celular</h1>
  <p className="mt-4 max-w-2xl text-lg text-muted">Capas, películas, energia, áudio, cabos e suportes. Produtos e preços demonstrativos; não vendemos celulares.</p>
  <div className="mt-10"><ShopClient initialCat={cat}/></div>
 </div></section>
}
