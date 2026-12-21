import ShopClient from "@/components/shop-client";
export default async function Loja({searchParams}:{searchParams:Promise<{cat?:string}>}){
 const {cat}=await searchParams;
 return <section className="bg-white pt-32"><div className="ds-container pb-20">
  <h1 className="sr-only">Acessórios para celular</h1>
  <p className="max-w-2xl text-lg text-muted">Capas, películas, energia, áudio, cabos e suportes. Produtos e preços demonstrativos; não vendemos celulares.</p>
  <div className="mt-10"><ShopClient initialCat={cat}/></div>
 </div></section>
}
