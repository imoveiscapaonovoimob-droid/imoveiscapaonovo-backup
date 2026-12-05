import React from 'react';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { removedListingPath } from '@/lib/removed-listing';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getPropertyBySlugOrId } from '@/lib/actions/property.actions';
import { PropertyGallery } from '@/components/imoveis/PropertyGallery';
import { VideoEmbed } from '@/components/imoveis/VideoEmbed';
import { PropertyShareActions } from '@/components/imoveis/PropertyShareActions';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/home/Footer';
import { WHATSAPP_URL } from '@/lib/constants';
import { seaDistance } from '@/lib/distance';
import { propertyDescription, propertyTitle, SITE_URL } from '@/lib/seo';
import { BreadcrumbJsonLd } from '@/components/shared/Breadcrumbs';

/** Página de categoria e tipo schema.org de cada categoria de imóvel */
const CATEGORIES: Record<string, { path: string; label: string; schema: string }> = {
  casa: { path: '/casas-capao-novo', label: 'Casas', schema: 'House' },
  sobrado: { path: '/sobrados-capao-novo', label: 'Sobrados', schema: 'House' },
  vivenda: { path: '/vivendas-capao-novo', label: 'Vivendas', schema: 'House' },
  apartamento: { path: '/apartamentos-capao-novo', label: 'Apartamentos', schema: 'Apartment' },
  duplex: { path: '/duplex-capao-novo', label: 'Duplex', schema: 'Apartment' },
  studio: { path: '/studios-capao-novo', label: 'Studios', schema: 'Apartment' },
  jk: { path: '/jks-capao-novo', label: 'JKs', schema: 'Apartment' },
  terreno: { path: '/terrenos-capao-novo', label: 'Terrenos', schema: 'Place' },
  condominio: { path: '/imoveis-condominios', label: 'Imóveis em condomínio', schema: 'Accommodation' },
};
const ALL_PROPERTIES = { path: '/imoveis-capao-novo', label: 'Imóveis', schema: 'Accommodation' };
const categoryOf = (category?: string) => CATEGORIES[category?.toLowerCase() ?? ''] ?? ALL_PROPERTIES;

/** Limite da régua de distância do mar, em metros */
const SCALE_METERS = 500;

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const result = await getPropertyBySlugOrId(id);

  if (!result.success || !result.property) {
    return { title: 'Imóvel não encontrado | Imóveis Capão Novo' };
  }

  const property = result.property;
  const priceFormatted = formatCurrency(property.price);
  const location = property.location || property.address || 'Capão Novo';
  const mainImage = property.images?.find((i: any) => i.isMain)?.url || property.images?.[0]?.url;
  const description = propertyDescription({
    title: property.title,
    location,
    price: priceFormatted,
    bedrooms: property.features?.bedrooms,
    area: property.features?.area,
  });
  const url = `${SITE_URL}/imoveis/${property.slug}`;

  return {
    title: propertyTitle(property.title, priceFormatted),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      url,
      siteName: 'Imóveis Capão Novo',
      title: property.title,
      description,
      images: mainImage ? [{ url: mainImage, width: 1200, height: 630, alt: property.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: property.title,
      description,
      images: mainImage ? [mainImage] : undefined,
    },
  };
}

const amenityMap: Record<string, string> = {
  barbecue: 'Churrasqueira',
  kitchen_cabinets: 'Armários de Cozinha',
  pool: 'Piscina',
  balcony: 'Sacada / Varanda',
  gym: 'Academia',
  elevator: 'Elevador',
  furnished: 'Mobiliado',
  pet_friendly: 'Aceita Pets',
  security_24h: 'Portaria 24h',
  playground: 'Playground',
  party_room: 'Salão de Festas',
  sports_court: 'Quadra Esportiva',
  service_area: 'Área de Serviço',
  air_conditioning: 'Ar Condicionado',
  fireplace: 'Lareira',
  ocean_view: 'Vista para o Mar',
  view_sea: 'Vista para o Mar',
  view_panoramic: 'Vista Panorâmica',
  closet: 'Closet',
  heating: 'Calefação',
  decorated: 'Decorado',
  ofuro: 'Ofurô',
  alarm: 'Alarme',
  cctv: 'Circuito de TV',
  electric_fence: 'Cerca Elétrica',
  gate_house: 'Guarita',
  garden: 'Jardim',
  suite: 'Suíte Master'
};

function formatAmenity(key: string) {
  return amenityMap[key] || key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

export default async function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getPropertyBySlugOrId(id);

  if (!result.success || !result.property) {
    // falha do banco não é imóvel removido: só redireciona quando a busca funcionou
    const destination = result.error ? null : removedListingPath(id);
    if (destination) redirect(destination);
    notFound();
  }

  const property = result.property;
  const priceFormatted = formatCurrency(property.price);
  const mainImageUrl = property.images?.find((i: any) => i.isMain)?.url || property.images?.[0]?.url;
  const location = property.location || property.address || '';
  const distance = seaDistance(property);
  const pin = distance ? Math.min(distance.meters / SCALE_METERS, 1) * 100 : 0;

  const f = property.features || {};
  // números zerados são campos não preenchidos: não aparecem
  const facts = [
    f.area > 0 && { value: `${f.area} m²`, label: 'área' },
    f.bedrooms > 0 && { value: f.bedrooms, label: plural(f.bedrooms, 'dormitório', 'dormitórios') },
    f.suites > 0 && { value: f.suites, label: plural(f.suites, 'suíte', 'suítes') },
    f.bathrooms > 0 && { value: f.bathrooms, label: plural(f.bathrooms, 'banheiro', 'banheiros') },
    f.parking > 0 && { value: f.parking, label: plural(f.parking, 'vaga', 'vagas') },
  ].filter(Boolean) as { value: string | number; label: string }[];

  const costs = [
    property.values?.condo > 0 && ['Condomínio', formatCurrency(property.values.condo)],
    property.values?.iptu > 0 && ['IPTU anual', formatCurrency(property.values.iptu)],
  ].filter(Boolean) as [string, string][];

  const building = [
    property.buildingInfo?.year && ['Construção', property.buildingInfo.year],
    property.buildingInfo?.position && ['Posição solar', property.buildingInfo.position],
    property.buildingInfo?.condition && ['Condição', property.buildingInfo.condition],
  ].filter(Boolean) as [string, string | number][];

  const visitUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(`Olá! Gostaria de agendar uma visita exclusiva para o imóvel: ${property.title}. Poderiam me dar mais informações?`)}`;
  const doubtUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(`Olá! Tenho interesse no imóvel que encontrei no site: ${property.title}.`)}`;

  const category = categoryOf(property.category);
  const isBuilt = category.schema !== 'Place';
  const accommodation = {
    '@type': category.schema,
    name: property.title,
    ...(isBuilt && f.bedrooms > 0 && { numberOfBedrooms: f.bedrooms }),
    ...(isBuilt && f.bathrooms > 0 && { numberOfBathroomsTotal: f.bathrooms }),
    ...(isBuilt && f.area > 0 && { floorSize: { '@type': 'QuantitativeValue', value: f.area, unitCode: 'MTK' } }),
    // Só a cidade: rua e número podem estar ocultos no anúncio
    address: { '@type': 'PostalAddress', addressLocality: 'Capão da Canoa', addressRegion: 'RS', addressCountry: 'BR' },
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: property.title,
    description: property.description,
    image: property.images?.map((i: any) => i.url) || (mainImageUrl ? [mainImageUrl] : undefined),
    category: property.category,
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/imoveis/${property.slug}`,
      itemOffered: accommodation,
      priceCurrency: 'BRL',
      price: property.price,
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'RealEstateAgent',
        name: 'Imóveis Capão Novo',
      },
    },
  };

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: category.label, path: category.path },
          { name: property.title, path: `/imoveis/${property.slug}` },
        ]}
      />
      <Header />

      <div className="wrap flex flex-col pt-[76px] md:pt-24">
        <div className="order-1 flex items-center justify-between gap-4 py-2 md:mb-2">
          <Link href="/imoveis" className="flex items-center gap-2 py-2 text-sm whitespace-nowrap text-texto transition-colors hover:text-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Voltar<span className="hidden sm:inline"> aos imóveis</span></span>
          </Link>
          <PropertyShareActions
            title={property.title}
            slug={property.slug}
            mainImage={mainImageUrl || '/images/prop1.jpg'}
            price={priceFormatted}
            bedrooms={f.bedrooms}
            area={f.area}
          />
        </div>

        {/* No celular as fotos vêm antes do título; no computador, depois */}
        <div className="order-3 mt-4 grid items-end gap-3 md:order-2 md:mt-0 md:mb-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8">
          <div>
            {property.exclusivity && (
              <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-[13px] font-semibold text-white">Exclusividade</span>
            )}
            <h1 className="max-w-[30ch] text-[clamp(26px,3.2vw,42px)] leading-[1.12]">{property.title}</h1>
            <p className="mt-2 text-sm text-texto">
              {[location, distance && (distance.meters === 0 ? distance.label.toLowerCase() : `a ${distance.label}`)].filter(Boolean).join(', ')}
            </p>
          </div>
          <p className="-order-1 font-serif text-[clamp(32px,4vw,52px)] leading-none whitespace-nowrap tabular-nums md:order-none">
            {priceFormatted}
          </p>
        </div>

        <div className="order-2 md:order-3">
          <PropertyGallery title={property.title} images={property.images} mainImageFallback="/images/prop1.jpg" />
        </div>
      </div>

      <div className="wrap grid items-start gap-[clamp(32px,6vw,96px)] py-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:pt-14 lg:pb-24">
        <div className="min-w-0 divide-y divide-linha [&>section]:py-8 [&>section:first-child]:pt-0">
          {facts.length > 0 && (
            <section aria-label="Características">
              <dl className="flex flex-wrap gap-x-11 gap-y-4">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col-reverse">
                    <dt className="text-sm text-texto">{fact.label}</dt>
                    <dd className="font-serif text-[34px] leading-tight tabular-nums">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {distance && (
            <section>
              <h2 className="mb-1 text-[26px]">Distância do mar</h2>
              <div className="relative mt-11 mb-3 h-2 rounded-full faixa-mar">
                <span
                  className="absolute top-1/2 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-primary shadow-[0_2px_8px_rgba(8,32,47,0.35)]"
                  style={{ left: `clamp(11px, ${pin}%, calc(100% - 11px))` }}
                />
                <span
                  className="absolute bottom-5 text-sm font-semibold whitespace-nowrap"
                  style={{ left: `${pin}%`, transform: `translateX(-${pin}%)` }}
                >
                  {distance.label}
                </span>
              </div>
              <div className="flex justify-between text-[13px] text-texto">
                <span>Mar</span>
                <span>{SCALE_METERS} m ou mais</span>
              </div>
            </section>
          )}

          {property.description && (
            <section>
              <h2 className="mb-4 text-[26px]">Sobre o imóvel</h2>
              <p className="max-w-[65ch] text-[17px] leading-[1.75] whitespace-pre-line">{property.description}</p>
            </section>
          )}

          {property.amenities?.length > 0 && (
            <section>
              <h2 className="mb-4 text-[26px]">Diferenciais e comodidades</h2>
              <ul className="flex flex-wrap gap-2">
                {property.amenities.map((amenity: string) => (
                  <li key={amenity} className="rounded-full bg-nevoa px-3.5 py-2 text-sm">{formatAmenity(amenity)}</li>
                ))}
              </ul>
            </section>
          )}

          {building.length > 0 && (
            <section>
              <h2 className="mb-4 text-[26px]">Detalhes técnicos</h2>
              <dl className="flex flex-wrap gap-x-11 gap-y-4">
                {building.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm text-texto">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {(property.youtubeId || property.instagramUrl) && (
            <section>
              <VideoEmbed youtubeUrl={property.youtubeId} instagramUrl={property.instagramUrl} title={property.title} />
            </section>
          )}

          <section>
            <Link href={category.path} className="link-sublinhado">
              Ver mais {category.label === 'JKs' ? 'JKs' : category.label.toLowerCase()} à venda
            </Link>
          </section>
        </div>

        <aside className="rounded-[18px] bg-primary p-7 text-white lg:sticky lg:top-[100px]">
          <div className="mb-5 flex items-center gap-3.5">
            <Image src="/images/leninekerber.jpg" alt="Lenine Kerber" width={120} height={120} className="h-[60px] w-[60px] shrink-0 rounded-full object-cover" />
            <div>
              <p className="font-serif text-[21px]">Lenine Kerber</p>
              <p className="text-[13px] text-white/75">Corretor, CRECI-RS 85.784F</p>
            </div>
          </div>
          {costs.length > 0 && (
            <dl className="mb-2 flex flex-col gap-2 border-b border-white/20 pb-4 text-sm">
              {costs.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt>{label}</dt>
                  <dd className="tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <a href={visitUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-3 w-full">Agendar visita</a>
          <a href={doubtUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass mt-3 w-full">Tirar dúvidas no WhatsApp</a>
        </aside>
      </div>

      <Footer />

      {/* Barra fixa no celular */}
      <div aria-hidden="true" className="h-16 bg-nevoa lg:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-linha bg-white px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] lg:hidden">
        <span className="text-xl font-semibold tabular-nums">{priceFormatted}</span>
        <a href={visitUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">Agendar visita</a>
      </div>
    </main>
  );
}
