"use client";
import {useState} from "react";import {ArrowRight,Check} from "lucide-react";
export default function Newsletter(){const [done,setDone]=useState(false);
return <form onSubmit={e=>{e.preventDefault();setDone(true)}} className="mt-6 flex max-w-xl items-center gap-2 rounded-full bg-white/10 p-1.5 ring-1 ring-white/20 backdrop-blur">
<label className="sr-only" htmlFor="news-email">Seu e-mail (demonstração)</label>
<input id="news-email" type="email" required placeholder="Seu e-mail (demonstração)" className="min-w-0 flex-1 bg-transparent px-4 text-white placeholder:text-muted outline-none"/>
<button className="btn btn-primary shrink-0 !min-h-11" aria-label="Assinar demonstração">{done?<Check className="h-5 w-5"/>:<ArrowRight className="h-5 w-5"/>}</button>
{done&&<span className="sr-only" role="status">Demonstração registrada, nenhum e-mail foi enviado.</span>}
</form>}
