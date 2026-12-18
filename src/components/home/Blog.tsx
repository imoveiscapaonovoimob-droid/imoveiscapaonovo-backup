import React from "react";
import Image from "next/image";
import Link from "next/link";
import { TrendingUp, PenTool, Building2, Wallet, Home, Newspaper, Waves } from "lucide-react";
import { BARRA_NORTE_IMAGE } from "@/lib/barra-norte";
import { cn } from "@/lib/utils";

const ARTICLES = [
  {
    category: "Lançamentos · Análise",
    title: "Barra Norte em Capão da Canoa: o novo bairro planejado visto por um corretor",
    excerpt: "O primeiro bairro planejado de Capão da Canoa, analisado por quem vende imóveis no litoral norte todos os dias.",
    image: BARRA_NORTE_IMAGE.desktop,
    mobileImage: BARRA_NORTE_IMAGE.mobile,
    alt: BARRA_NORTE_IMAGE.alt,
    icon: <Building2 size={14} />,
    href: "/blog/barra-norte-capao-da-canoa",
    featured: true,
  },
  {
    category: "Lançamentos · Condomínios",
    title: "CORE em Capão da Canoa: 289 lotes, lagos e área de convivência no litoral norte gaúcho",
    excerpt: "Dois núcleos separados: um privativo, para morar, e outro de convivência, com esporte, bem-estar e lazer.",
    image: "/images/core/core-vista-aerea-do-conjunto.jpg",
    alt: "CORE, empreendimento horizontal em Capão da Canoa: vista aérea do conjunto (imagem meramente ilustrativa)",
    icon: <Waves size={14} />,
    href: "/core-capao-da-canoa",
  },
  {
    category: "Na mídia · Lançamentos",
    title: "Exame destaca a DeMello: do arroz ao bairro planejado de Capão da Canoa",
    excerpt: "O que a reportagem de 11 de dezembro revela sobre o Barra Norte e por que ela interessa a quem está de olho no Oceano.",
    image: BARRA_NORTE_IMAGE.desktop,
    alt: BARRA_NORTE_IMAGE.alt,
    imageClass: "object-right", // recorte sem o texto da arte
    icon: <Newspaper size={14} />,
    href: "/blog/exame-demello-barra-norte",
  },
  {
    category: "Investimento · Lançamentos",
    title: "Vale a pena investir em lote no Barra Norte? O que um corretor olharia antes de comprar",
    excerpt: "Preço de lançamento, pagamento em 72 meses e os riscos que valem uma pergunta antes de reservar.",
    image: BARRA_NORTE_IMAGE.desktop,
    alt: BARRA_NORTE_IMAGE.alt,
    imageClass: "object-right", // recorte sem o texto da arte
    icon: <Wallet size={14} />,
    href: "/blog/investir-lote-barra-norte",
  },
  {
    category: "Condomínios · Análise",
    title: "Condomínio dentro de um bairro planejado: o que muda em relação aos condomínios do litoral",
    excerpt: "Por que o Oceano Barra Norte foi pensado para quem vai morar o ano todo no litoral.",
    image: BARRA_NORTE_IMAGE.desktop,
    alt: BARRA_NORTE_IMAGE.alt,
    imageClass: "object-right", // recorte sem o texto da arte
    icon: <Home size={14} />,
    href: "/blog/condominio-dentro-de-bairro-planejado-capao-da-canoa",
  },
  {
    category: "Estratégia",
    title: "Por que investir em Capão da Canoa agora?",
    excerpt: "Uma análise técnica sobre valorização, demografia e infraestrutura no Litoral Norte gaúcho — e por que o momento atual merece atenção estratégica.",
    image: "/blog1_new.png",
    icon: <TrendingUp size={14} />,
    href: "/blog/investir-capao-da-canoa",
  },
  {
    category: "Curadoria",
    title: "Os melhores imóveis frente-mar de 2026",
    excerpt: "Nossa seleção anual de residências que redefinem o conceito de luxo e 'pé-na-areia' no litoral gaúcho.",
    image: "/blog2_new.jpeg",
    icon: <PenTool size={14} />,
    href: "/blog/melhores-imoveis-frente-mar-2026",
  },
];

export const Blog = () => {
  return (
    <section className="py-16 sm:py-32 px-6 lg:px-12 bg-white">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-10 sm:mb-32">
          <span className="text-secondary text-[10px] font-sans font-black tracking-[0.4em] uppercase mb-6 block">
            Nossa Visão
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary leading-tight tracking-tighter lowercase">
            inteligência <span className="italic">imobiliária</span>
          </h2>
          <div className="w-12 h-[1px] bg-secondary mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-20 lg:gap-32">
          {ARTICLES.map((article, idx) => (
            <Link key={idx} href={article.href} className={cn("flex flex-col group cursor-pointer", article.featured && "md:col-span-2")}>
              <article className="flex flex-col flex-grow">
                <div className={cn(
                  "overflow-hidden mb-6 sm:mb-12 bg-surface-container-low transition-all duration-700 group-hover:shadow-[0_40px_80px_-15px_rgba(0,22,41,0.1)]",
                  // o destaque mostra a arte inteira: quadrada no celular, faixa no computador
                  article.featured ? "aspect-square md:aspect-[4/1]" : "aspect-[16/10]",
                )}>
                  {article.mobileImage ? (
                    <picture>
                      <source media="(max-width: 767px)" srcSet={article.mobileImage} />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={article.image} alt={article.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
                    </picture>
                  ) : (
                    <Image
                      src={article.image}
                      alt={article.title}
                      width={800}
                      height={500}
                      className={cn("w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out", article.imageClass)}
                    />
                  )}
                </div>
                <div className="flex flex-col flex-grow">
                  <div className="flex items-center gap-4 mb-3 sm:mb-6">
                    <span className="text-secondary">{article.icon}</span>
                    <span className="text-secondary text-[9px] font-sans font-black tracking-[0.4em] uppercase block">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif text-primary mb-3 sm:mb-6 group-hover:text-secondary transition-colors duration-500 leading-tight">
                    {article.title}
                  </h3>
                  <p className="text-primary/60 text-base sm:text-lg font-serif italic leading-relaxed mb-6 sm:mb-10 flex-grow">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-6 text-primary group-hover:text-secondary transition-all duration-300">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em]">Ler Artigo</span>
                    <div className="w-12 h-[1px] bg-outline-variant group-hover:w-20 group-hover:bg-secondary transition-all duration-500" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
