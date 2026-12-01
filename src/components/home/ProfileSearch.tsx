import React from "react";
import Link from "next/link";

const PROFILES = [
  {
    title: "Casas em Capão Novo",
    description: "Residências com conforto, espaço e localização privilegiada.",
    cta: "Ver casas à venda em Capão Novo",
    href: "/casas-capao-novo",
  },
  {
    title: "Apartamentos em Capão Novo",
    description: "Praticidade, segurança e excelente custo-benefício no litoral.",
    cta: "Ver apartamentos à venda em Capão Novo",
    href: "/apartamentos-capao-novo",
  },
  {
    title: "Terrenos em Capão Novo",
    description: "Oportunidades para construir ou investir em uma das regiões que mais crescem.",
    cta: "Ver terrenos à venda em Capão Novo",
    href: "/terrenos-capao-novo",
  },
  {
    title: "Condomínios em Capão Novo",
    description: "Segurança, lazer e alto padrão para morar ou investir com tranquilidade.",
    cta: "Ver imóveis em condomínio",
    href: "/imoveis-condominios",
  },
];

export const ProfileSearch = () => {
  return (
    <section className="py-[clamp(56px,7vw,96px)]">
      <div className="wrap">
        <h2 className="mb-8 max-w-[18ch] text-[clamp(30px,3.6vw,46px)] leading-[1.1]">
          Encontre o imóvel ideal em Capão Novo
        </h2>
        <ul className="grid border-t border-linha md:grid-cols-2 md:gap-x-16">
          {PROFILES.map((profile) => (
            <li key={profile.href} className="border-b border-linha">
              <Link href={profile.href} className="group block py-6">
                <h3 className="text-2xl transition-colors group-hover:text-secondary">{profile.title}</h3>
                <p className="mt-1 text-texto">{profile.description}</p>
                <span className="mt-3 inline-block link-sublinhado">{profile.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
