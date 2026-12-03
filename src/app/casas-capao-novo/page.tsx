import { Header } from "@/components/layout/Header";
import { ProfileSearch } from "@/components/home/ProfileSearch";
import { CTA } from "@/components/home/CTA";
import { Footer } from "@/components/home/Footer";
import { searchProperties } from "@/lib/actions/property.actions";
import { PropertyCard } from "@/components/home/PropertyCard";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/shared/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/casas-capao-novo",
  title: "Casas à Venda em Capão Novo | Imóveis Capão Novo",
  description: "Casas à venda em Capão Novo, Capão da Canoa (RS). Veja fotos, preços e detalhes de cada imóvel e fale direto com o corretor pelo WhatsApp.",
});

export default async function Page() {
  const { properties } = await searchProperties({ category: "casa" });

  return (
    <main className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: "Casas", path: "/casas-capao-novo" }]} />
      <Header />

      {/* HEADER SEO */}
      <section className="pt-32 pb-8 px-6 lg:px-10 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">
          Casas em Capão Novo
        </h1>
        <article className="prose prose-lg text-secondary max-w-none">
          <p>
            Encontrar a casa dos sonhos nunca foi tão simples e seguro. Trabalhamos exclusivamente com as mais selecionadas <strong>Casas em Capão Novo</strong>.
            Nossa carteira atende quem busca alto padrão, propriedades de frente mar, casas isoladas ou localizadas nas áreas mais reservadas e cobiçadas como o Capão Novo Village ou o Posto 4.
            Ao focar no atendimento via WhatsApp, criamos exclusividade para sua curadoria e negociações discretas com os construtores da região.
          </p>
        </article>
      </section>

      {/* Grid de Imóveis (Casas) */}
      <div className="bg-surface-container-low py-16 px-6 lg:px-10">
        <div className="max-w-[1440px] mx-auto">
          {properties && properties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {properties.map((property: any) => (
                <PropertyCard 
                  key={property._id}
                  id={property._id}
                  title={property.title}
                  price={property.price}
                  location={property.location}
                  beds={property.features?.bedrooms || 0}
                  image={property.images?.find((i: any) => i.isMain)?.url || property.images?.[0]?.url || "/images/placeholder-property.jpg"}
                  slug={property.slug}
                  tags={[property.category].filter(Boolean)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white border border-black/5 rounded-lg">
              <h3 className="font-noto text-2xl text-primary mb-4">Nenhuma casa encontrada no momento.</h3>
            </div>
          )}
        </div>
      </div>

      <ProfileSearch />

      {/* FAQ DE CONVERSÃO */}
      <section className="py-16 px-6 lg:px-10 max-w-3xl mx-auto">
        <h2 className="text-2xl font-serif text-primary mb-6">Perguntas Frequentes (Casas em Capão Novo)</h2>
        <div className="space-y-4">
          <details className="p-4 border border-secondary/20 bg-white rounded-lg">
            <summary className="font-bold cursor-pointer text-primary">Qual o preço médio das casas em Capão Novo?</summary>
            <p className="mt-4 text-secondary">O valor das propriedades é elástico e reflete a exclusividade. Há opções mais clássicas e vilas que partem de valores atrativos, até gigantescos casarões em condomínios debruçados no mar superando as cifras milionárias. Converse com nossa consultoria pelo WhatsApp para opções no seu orçamento.</p>
          </details>
          <details className="p-4 border border-secondary/20 bg-white rounded-lg">
            <summary className="font-bold cursor-pointer text-primary">Capão Novo aceita permuta de imóveis?</summary>
            <p className="mt-4 text-secondary">Vários vendedores de alto nível da nossa base negociam permutas em Porto Alegre ou outras partes do RS e de SC. Entre em contato detalhando a sua intenção.</p>
          </details>
        </div>
      </section>

      <CTA />

      <Footer />
    </main>
  );
}
