
import Link from "next/link";
export default function Footer(){return <footer className="bg-slate-950 text-slate-300"><div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
<div className="md:col-span-2"><p className="font-[family-name:var(--font-sora)] text-2xl font-extrabold text-white">CARIOCAS <span className="text-blue-400">INFOCEL</span></p><p className="mt-4 max-w-md leading-relaxed">Acessórios para celulares e assistência técnica. Protótipo demonstrativo: informações comerciais oficiais ainda serão confirmadas.</p></div>
<div><h3 className="font-bold text-white">Navegação</h3><ul className="mt-4 space-y-3"><li><Link href="/loja">Loja de acessórios</Link></li><li><Link href="/assistencia">Assistência técnica</Link></li><li><Link href="/lojas">Nossas lojas</Link></li><li><Link href="/sobre">Sobre nós</Link></li></ul></div>
<div><h3 className="font-bold text-white">Importante</h3><p className="mt-4 leading-relaxed">Não vendemos celulares neste protótipo. Checkout apenas demonstrativo, sem cobrança ou envio de pedido real.</p></div>
</div><div className="border-t border-white/10 py-5 text-center text-sm">Cariocas Infocel · experiência demonstrativa</div></footer>}
