import Image from "next/image";
import Link from "next/link";
import {categories} from "@/data/products";
export default function Footer(){return <footer className="border-t border-surface bg-white text-muted">
 <div className="ds-container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
  <div className="lg:col-span-2">
   <p className="flex items-center gap-3"><Image src="/images/logo-cariocas-infocel.png" alt="Logo Cariocas Infocel" width={150} height={150} className="h-11 w-11 shrink-0 rounded-full object-cover"/><span className="leading-none"><strong className="block font-display tracking-tight text-textdark">CARIOCAS</strong><small className="tracking-widest text-brand">INFOCEL</small></span></p>
   <p className="mt-4 max-w-sm leading-relaxed">Acessórios para celulares e assistência técnica. Tecnologia em movimento, com experiência demonstrativa.</p>
   <p className="mt-4 text-sm">Não vendemos celulares. Checkout fictício, sem cobrança ou pedido real.</p>
  </div>
  <nav aria-label="Navegação do rodapé"><h3 className="font-display font-bold text-textdark">Navegação</h3>
   <ul className="mt-4 space-y-3"><li><Link className="hover:text-brand" href="/loja">Loja de acessórios</Link></li><li><Link className="hover:text-brand" href="/assistencia">Assistência técnica</Link></li><li><Link className="hover:text-brand" href="/lojas">Nossas lojas</Link></li><li><Link className="hover:text-brand" href="/sobre">Sobre nós</Link></li></ul></nav>
  <nav aria-label="Categorias do rodapé"><h3 className="font-display font-bold text-textdark">Categorias</h3>
   <ul className="mt-4 space-y-3">{categories.map(c=><li key={c}><Link className="hover:text-brand" href={`/loja?cat=${encodeURIComponent(c)}`}>{c}</Link></li>)}</ul></nav>
  <div><h3 className="font-display font-bold text-textdark">Atendimento</h3>
   <p className="mt-4 leading-relaxed">Unidades, endereços, telefones e horários oficiais serão publicados após confirmação da empresa.</p>
   <Link href="/assistencia" className="btn btn-primary mt-5 !min-h-11 text-sm">Solicitar orçamento</Link></div>
 </div>
 <div className="border-t border-surface py-5 text-center text-sm">Cariocas Infocel · protótipo demonstrativo · produtos e preços fictícios</div>
</footer>}
