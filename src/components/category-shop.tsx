import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/data/products";

type CategoryCard = {
  name: Category;
  image: string;
  alt: string;
};

// As seis categorias reais da loja, com foto de produto já existente no projeto.
const categoryCards: CategoryCard[] = [
  {
    name: "Capas",
    image: "/images/produtos/capa-couro-premium.webp",
    alt: "Capa de celular premium em fundo escuro",
  },
  {
    name: "Películas",
    image: "/images/produtos/pelicula-privacidade.webp",
    alt: "Celular com película de privacidade em fundo escuro",
  },
  {
    name: "Energia",
    image: "/images/produtos/power-bank-10000.webp",
    alt: "Power bank preto em fundo escuro",
  },
  {
    name: "Áudio",
    image: "/images/produtos/fone-bluetooth-pro.webp",
    alt: "Fone Bluetooth branco no estojo de carga",
  },
  {
    name: "Cabos e adaptadores",
    image: "/images/produtos/cabo-trancado-usbc.webp",
    alt: "Cabo USB-C trançado enrolado em fundo escuro",
  },
  {
    name: "Suportes",
    image: "/images/produtos/suporte-mesa-articulado.webp",
    alt: "Suporte de mesa articulado para celular",
  },
];

export default function CategoryShop() {
  return (
    <section
      id="categorias"
      aria-labelledby="categorias-titulo"
      // Fundo igual ao da seção "Monte seu kit" acima: grafite #141414.
      // O degradê é só o detalhe da transição entre as duas seções.
      className="relative scroll-mt-28 overflow-hidden bg-[#141414] text-white"
    >
      {/* Detalhe de degradê na transição: um véu azul suave que nasce
          na emenda e some pra dentro do grafite, com um fio de luz no
          topo que acende no centro e apaga nas pontas. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[linear-gradient(180deg,rgb(23_105_255/.07),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(55%_100%_at_50%_0%,rgb(23_105_255/.10),transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(23_105_255/.45)_50%,transparent)]"
      />
      <div className="ds-container relative py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2
            id="categorias-titulo"
            className="font-display text-[1.75rem] font-bold leading-tight tracking-tight sm:text-4xl"
          >
            Compre por categoria
          </h2>
          <Link
            href="/loja"
            className="group inline-flex items-center gap-1.5 pb-1 text-sm font-semibold text-white/80 transition hover:text-white"
          >
            Ver todas as categorias
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categoryCards.map((category) => (
            <Link
              key={category.name}
              href={`/loja?cat=${encodeURIComponent(category.name)}`}
              className="group overflow-hidden rounded-[18px] border border-white/10 bg-gradient-to-b from-[#1F1F1F] to-[#171717] shadow-[0_18px_45px_rgb(0_0_0/.35)] transition duration-300 hover:-translate-y-1 hover:border-luminous/60 hover:shadow-[0_22px_55px_rgb(23_105_255/.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
              aria-label={`Ver produtos da categoria ${category.name}`}
            >
              <span className="block aspect-[4/3] overflow-hidden bg-[#1A1A1A]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={category.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              </span>
              <span className="flex min-h-[92px] flex-col justify-between gap-3 p-4 sm:min-h-[100px]">
                <span className="font-display text-[15px] font-bold leading-snug tracking-tight sm:text-base">
                  {category.name}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/65 transition group-hover:text-white">
                  Comprar agora
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
