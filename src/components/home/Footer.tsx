import React from "react";
import Link from "next/link";
import { SOCIAL_LINKS, WHATSAPP_MESSAGES } from "@/lib/constants";

const COLUMNS = [
  {
    title: "Imóveis",
    links: [
      { label: "Todos os imóveis", href: "/imoveis-capao-novo" },
      { label: "Casas", href: "/casas-capao-novo" },
      { label: "Apartamentos", href: "/apartamentos-capao-novo" },
      { label: "Sobrados", href: "/sobrados-capao-novo" },
      { label: "Terrenos", href: "/terrenos-capao-novo" },
    ],
  },
  {
    title: "Regiões e condomínios",
    links: [
      { label: "Posto 4", href: "/imoveis-capao-novo-posto-4" },
      { label: "Posto 5", href: "/imoveis-capao-novo-posto-5" },
      { label: "Village", href: "/imoveis-capao-novo-village" },
      { label: "Costa Serena", href: "/imoveis-costa-serena" },
      { label: "Velas da Marina", href: "/imoveis-velas-da-marina" },
      { label: "Terrasul", href: "/imoveis-terrasul" },
      { label: "Barra Norte", href: "/barra-norte" },
    ],
  },
  {
    title: "Imobiliária",
    links: [
      { label: "Sobre nós", href: "/sobre" },
      { label: "Guia de Capão Novo", href: "/guia" },
      { label: "Blog", href: "/blog" },
      { label: "Privacidade", href: "/politica-privacidade" },
    ],
  },
];

export const Footer = () => {
  const socials = [
    { label: "WhatsApp", href: WHATSAPP_MESSAGES.geral },
    { label: "Instagram", href: SOCIAL_LINKS.instagram },
    { label: "Facebook", href: SOCIAL_LINKS.facebook },
    { label: "YouTube", href: SOCIAL_LINKS.youtube },
  ].filter((s) => s.href);

  return (
    <footer className="bg-nevoa pt-16 pb-28 text-[15px] text-primary">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex flex-col leading-none">
              <span className="font-serif text-4xl">Imóveis</span>
              <span className="mt-1.5 text-sm font-semibold uppercase tracking-[0.3em] text-[#6b500f]">Capão Novo</span>
            </Link>
            <p className="mt-5 max-w-[34ch] text-texto">
              Curadoria de imóveis no litoral norte gaúcho, há 2 anos perto de quem quer morar ou veranear à beira-mar.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block py-2 font-semibold hover:text-secondary">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h2 className="mb-3 font-sans text-[15px] font-semibold tracking-normal">{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1.5 text-texto transition-colors hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-1 border-t border-linha pt-6 text-sm text-texto">
          <address className="not-italic">Rua das Sempre-Vivas, 3813, Posto 4, Capão Novo, Capão da Canoa, RS</address>
          <span>© {new Date().getFullYear()} Imóveis Capão Novo. CRECI-RS 85.784F</span>
        </div>
      </div>
    </footer>
  );
};
