import CheckoutClient from "@/components/checkout-client";
const steps=["Recebimento","Pagamento demo","Confirmação"];
export default function Checkout(){return <section className="bg-surface pt-36"><div className="ds-container pb-20">
 <h1 className="section-title !text-5xl">Finalização demonstrativa</h1>
 <p className="mb-8 mt-3 text-muted">Simule o fluxo sem cobrança ou envio real.</p>
 <ol className="mb-10 flex flex-wrap items-center gap-3" aria-label="Etapas do checkout demonstrativo">
  {steps.map((s,i)=><li key={s} className="flex items-center gap-3">
   <span className={`grid h-9 w-9 place-items-center rounded-full font-display text-sm font-extrabold ${i===0?"bg-brand text-white":"bg-white text-muted"}`}>{i+1}</span>
   <span className={`font-semibold ${i===0?"text-textdark":"text-muted"}`}>{s}</span>
   {i<steps.length-1&&<span className="mx-1 hidden h-px w-10 bg-muted/40 sm:block" aria-hidden/>}
  </li>)}
 </ol>
 <CheckoutClient/>
</div></section>}
