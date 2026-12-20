
import Link from "next/link";import {BatteryCharging,Headphones,Layers,MapPin,ShieldCheck,Smartphone,Truck,Wrench,Zap} from "lucide-react";
import Hero3D from "@/components/hero-3d";import ShopClient from "@/components/shop-client";
const cats:[string,React.ElementType,string][]=[["Capas",ShieldCheck,"Proteção com estilo"],["Películas",Layers,"Tela protegida"],["Energia",Zap,"Carga rápida"],["Áudio",Headphones,"Som para todo dia"]];
export default function Home(){return <>
<Hero3D/>
<section id="vitrine" className="scroll-mt-28 bg-white"><div className="mx-auto ds-container px-4 py-20 sm:px-6 lg:px-8">
<div className="flex flex-wrap items-end justify-between gap-6"><div><p className="ds-eyebrow">Loja de acessórios</p><h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Tudo para o seu celular.<br/><span className="text-brand">Sem vender celular.</span></h2></div><Link href="/loja" className="btn btn-secondary">Ver loja completa</Link></div>
<div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cats.map(([name,Icon,desc])=><Link key={name} href="/loja" className="group rounded-card bg-ink p-6 text-white transition hover:-translate-y-1 hover:bg-brand"><Icon className="h-9 w-9 text-luminous group-hover:text-white"/><h3 className="mt-8 font-display text-xl font-bold">{name}</h3><p className="mt-1 text-muted">{desc}</p></Link>)}</div>
<div className="mt-14"><ShopClient compact/></div>
</div></section>
<section className="bg-ink text-white"><div className="mx-auto grid ds-container gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
<div><p className="ds-eyebrow ds-eyebrow-light">Assistência técnica</p><h2 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">Seu aparelho parou?<br/>A gente ajuda a voltar.</h2><p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">Escolha uma unidade demonstrativa, conte o problema e leve o aparelho presencialmente para avaliação. Sem agendamento complexo.</p><Link href="/assistencia" className="btn btn-primary mt-8"><Wrench className="h-5 w-5"/>Solicitar orçamento</Link></div>
<div className="grid gap-4 sm:grid-cols-2">{([[Smartphone,"Tela e display"],[BatteryCharging,"Bateria e carga"],[Zap,"Diagnóstico elétrico"],[ShieldCheck,"Proteção pós-reparo" ]] as [React.ElementType,string][]).map(([Icon,label])=><div key={label} className="rounded-card border border-white/10 bg-white/5 p-6"><Icon className="h-8 w-8 text-luminous"/><h3 className="mt-10 font-bold">{label}</h3><p className="mt-2 text-sm text-muted">Serviço demonstrativo, sujeito à avaliação presencial.</p></div>)}</div>
</div></section>
<section className="bg-surface"><div className="mx-auto grid ds-container gap-6 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
{([[Truck,"Entrega no Rio","Área restrita ao Rio de Janeiro. Frete cobrado à parte, detalhes a confirmar."],[MapPin,"Unidades da rede","Endereços e horários oficiais serão publicados após confirmação."],[ShieldCheck,"Compra transparente","Protótipo sem pagamento real e sem envio de pedidos." ]] as [React.ElementType,string,string][]).map(([Icon,t,d])=><div key={t} className="rounded-card bg-white p-7 shadow-sm"><Icon className="h-8 w-8 text-brand"/><h3 className="mt-5 font-display text-xl font-bold">{t}</h3><p className="mt-2 leading-relaxed text-muted">{d}</p></div>)}
</div></section>
</>}
