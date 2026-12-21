import Image from "next/image";
import Link from "next/link";

const categorias: [string, string][] = [
  ["Capas", "Capas"],
  ["Películas", "Películas"],
  ["Carregadores", "Energia"],
  ["Cabos", "Cabos e adaptadores"],
  ["Fones", "Áudio"],
  ["Suportes", "Suportes"],
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#070B14] text-white" style={{ backgroundImage: "radial-gradient(circle at 12% 110%, rgba(23,105,255,.28), transparent 42%)" }}>
      <div className="ds-container grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12">
        <div className="col-span-2 flex items-start gap-4 sm:gap-5 lg:col-span-1">
          <Image src="/images/logo-cariocas-infocel.png" alt="Logo Cariocas Infocel" width={150} height={150} className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-brand/60 sm:h-24 sm:w-24" />
          <div>
            <p className="font-display text-xl font-bold tracking-tight">Cariocas Infocel</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/65">
              Conectando você ao que há de melhor em acessórios e assistência técnica.
            </p>
          </div>
        </div>
        <nav aria-label="Categorias do rodapé" className="lg:border-l lg:border-white/10 lg:pl-10">
          <h3 className="font-display text-sm font-bold">Categorias</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            {categorias.map(([label, cat]) => (
              <li key={label}><Link className="transition hover:text-white" href={`/loja?cat=${encodeURIComponent(cat)}`}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Institucional do rodapé">
          <h3 className="font-display text-sm font-bold">Institucional</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            <li><Link className="transition hover:text-white" href="/sobre">Sobre nós</Link></li>
            <li><Link className="transition hover:text-white" href="/assistencia">Assistência técnica</Link></li>
            <li><Link className="transition hover:text-white" href="/lojas">Contato</Link></li>
          </ul>
        </nav>
        <div className="col-span-2 lg:col-span-1">
          <h3 className="font-display text-sm font-bold">Acompanhe-nos</h3>
          <div className="mt-4 flex items-center gap-3">
            <span aria-label="Instagram da Cariocas Infocel" className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white/85 transition hover:border-brand hover:text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none"/></svg>
            </span>
            <Link href="/assistencia" aria-label="WhatsApp da Cariocas Infocel" className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white/85 transition hover:border-brand hover:text-white">
              <WhatsAppIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 pb-28 pt-5 text-center text-xs leading-relaxed text-white/45 sm:pb-5">
        Cariocas Infocel · protótipo demonstrativo · produtos e preços fictícios
      </div>
    </footer>
  );
}
