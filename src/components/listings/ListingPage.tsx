import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/home/Footer';
import { CTA } from '@/components/home/CTA';
import { PropertyCard } from '@/components/home/PropertyCard';
import { BreadcrumbJsonLd } from '@/components/shared/Breadcrumbs';
import { searchProperties } from '@/lib/actions/property.actions';
import { WHATSAPP_URL } from '@/lib/constants';

export interface ListingPageProps {
  path: string;
  breadcrumb: string;
  heading: string;
  intro: string;
  /** Quais imóveis publicados pertencem a esta página */
  match: (property: { title?: string; location?: string; category?: string }) => boolean;
  /** Completa a frase "Hoje temos 3 ___ na nossa lista" */
  noun: { one: string; many: string };
  emptyText: string;
  sectionTitle: string;
  checklist: string[];
  faq: { q: string; a: string }[];
  whatsappText: string;
  children?: React.ReactNode;
}

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

/** Resumo calculado a partir da lista, para nunca ficar desatualizado */
function summary(prices: number[], noun: ListingPageProps['noun']) {
  const count = prices.length;
  const valid = prices.filter((p) => p > 0);
  const min = currency.format(Math.min(...valid));
  const max = currency.format(Math.max(...valid));
  const range = !valid.length ? '' : min === max ? `, por ${min}` : `, de ${min} a ${max}`;
  return `Hoje temos ${count} ${count === 1 ? noun.one : noun.many} na nossa lista${range}.`;
}

export async function ListingPage(props: ListingPageProps) {
  const result = await searchProperties({});
  const properties = (result.properties ?? []).filter(props.match);
  const whatsapp = `${WHATSAPP_URL}?text=${encodeURIComponent(props.whatsappText)}`;

  return (
    <main className="min-h-screen bg-white">
      <BreadcrumbJsonLd items={[{ name: props.breadcrumb, path: props.path }]} />
      <Header />

      <section className="wrap pt-[128px] pb-10">
        <h1 className="mb-5 max-w-[22ch] text-[clamp(34px,4.8vw,58px)] leading-[1.08]">{props.heading}</h1>
        <p className="max-w-[68ch] text-[17px] leading-[1.75] text-texto">{props.intro}</p>
        {properties.length > 0 && (
          <p className="mt-4 font-semibold">{summary(properties.map((p: any) => Number(p.price) || 0), props.noun)}</p>
        )}
      </section>

      <section className="bg-nevoa py-[clamp(40px,6vw,72px)]">
        <div className="wrap">
          {properties.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {properties.map((p: any) => (
                <PropertyCard
                  key={p._id}
                  id={p._id}
                  slug={p.slug}
                  title={p.title}
                  location={p.location}
                  price={p.price}
                  beds={p.features?.bedrooms || 0}
                  image={p.images?.find((i: any) => i.isMain)?.url || p.images?.[0]?.url || '/images/prop1.jpg'}
                  tags={[p.category].filter(Boolean)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-8 md:p-10">
              <h2 className="mb-3 text-2xl md:text-3xl">{props.emptyText}</h2>
              <p className="mb-6 max-w-[62ch] text-texto">
                Diga o que você procura pelo WhatsApp. Avisamos quando surgir uma opção.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-solid">Falar no WhatsApp</a>
                <Link href="/imoveis-capao-novo" className="btn btn-line">Ver todos os imóveis</Link>
              </div>
            </div>
          )}
          {properties.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-solid">Falar no WhatsApp</a>
              <Link href="/imoveis-capao-novo" className="link-sublinhado">Ver todos os imóveis</Link>
            </div>
          )}
        </div>
      </section>

      {props.children}

      <section className="wrap py-[clamp(48px,7vw,88px)]">
        <div className="max-w-[760px]">
          <h2 className="mb-5 text-2xl md:text-3xl">{props.sectionTitle}</h2>
          <ul className="list-disc space-y-3 pl-5 text-[17px] leading-[1.7] text-texto">
            {props.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2 className="mt-14 mb-4 text-2xl md:text-3xl">Perguntas frequentes</h2>
          <div className="border-t border-linha">
            {props.faq.map((item) => (
              <details key={item.q} className="border-b border-linha py-4">
                <summary className="font-semibold text-primary">{item.q}</summary>
                <p className="mt-3 leading-[1.7] text-texto">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
