import ShopClient from "@/components/shop-client";
export default async function Loja({searchParams}:{searchParams:Promise<{cat?:string}>}){
 const {cat}=await searchParams;
 return <section className="bg-white pt-32"><div className="ds-container pb-20">
  <div className="overflow-hidden rounded-special bg-[#141414]">
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src="/images/banners/banner-monte-seu-kit.webp" alt="Monte seu kit — acessórios e assistência técnica Cariocas Infocel" className="w-full"/>
  </div>
  <h1 className="sr-only">Acessórios para celular</h1>
  <p className="mt-6 max-w-2xl text-lg text-muted">Capas, películas, energia, áudio, cabos e suportes. Produtos e preços demonstrativos; não vendemos celulares.</p>
  <div className="mt-10"><ShopClient initialCat={cat}/></div>
 </div></section>
}
