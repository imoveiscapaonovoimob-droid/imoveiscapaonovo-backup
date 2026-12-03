import React from 'react';
import { SearchBar } from '@/components/home/SearchBar';
import { PropertyCard } from '@/components/home/PropertyCard';
import { searchProperties } from '@/lib/actions/property.actions';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/home/Footer';
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/shared/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/imoveis",
  title: "Buscar Imóveis à Venda em Capão Novo | Imóveis Capão Novo",
  description: "Busque casas, apartamentos, sobrados e terrenos à venda em Capão Novo e região por tipo, bairro e faixa de preço.",
});

export default async function SearchResultsPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }> | { [key: string]: string | string[] | undefined };
}) {
  const searchParams = await props.searchParams;
  
  const tipo = searchParams?.tipo as string;
  const min = searchParams?.min as string;
  const max = searchParams?.max as string;
  const local = searchParams?.local as string;

  const { properties, success } = await searchProperties({
    category: tipo,
    minPrice: min,
    maxPrice: max,
    location: local,
  });

  return (
    <main className="min-h-screen bg-[#FDFDFD]">
      <BreadcrumbJsonLd items={[{ name: "Buscar imóveis", path: "/imoveis" }]} />
      <Header />
      
      {/* Search Header */}
      <div className="bg-ceu pt-[116px] pb-10">
        <div className="max-w-[1200px] mx-auto px-6">
          <h1 className="text-4xl md:text-5xl mb-2">
            Resultados da Busca
          </h1>
          <p className="text-texto">
            Encontramos {properties.length} imóveis para você
          </p>
        </div>
        <div className="wrap relative z-10 -mb-16 mt-8">
          <SearchBar />
        </div>
      </div>

      {/* Results Grid */}
      <div className="max-w-[1200px] mx-auto px-6 pt-32 pb-24">
        {properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {properties.map((property: any) => (
              <PropertyCard 
                key={property._id}
                id={property._id}
                title={property.title}
                price={property.price}
                location={property.location}
                beds={property.features?.bedrooms || 0}
                image={property.images?.[0]?.url || "/images/placeholder-property.jpg"}
                slug={property.slug}
                tags={[property.category, property.type].filter(Boolean)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-black/5 rounded-lg">
            <h3 className="font-noto text-2xl text-primary mb-4">Nenhum imóvel encontrado</h3>
            <p className="font-manrope text-[#002B49]/60 max-w-md mx-auto">
              Tente ajustar seus filtros ou entre em contato conosco para ajudarmos na sua busca.
            </p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
