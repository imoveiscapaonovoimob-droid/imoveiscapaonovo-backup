import { Header } from "@/components/layout/Header";
import { PropertyGrid } from "@/components/home/PropertyGrid";
import { CTA } from "@/components/home/CTA";
import { Footer } from "@/components/home/Footer";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/shared/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/imoveis-costa-serena",
  title: "Imóveis à Venda no Costa Serena | Imóveis Capão Novo",
  description: "Imóveis no Condomínio Costa Serena e região, em Capão da Canoa (RS). Fale com o corretor para saber o que está disponível no litoral norte.",
  keywords: ["imóveis Costa Serena", "condomínio Costa Serena Capão da Canoa", "imóveis litoral norte rs", "apartamentos alto padrão Capão da Canoa"],
});

export default function Page() {
  return (
    <main className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: "Costa Serena", path: "/imoveis-costa-serena" }]} />
      <Header />
      <section className="pt-32 pb-8 px-6 lg:px-10 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">
          Condomínio Costa Serena
        </h1>
        <article className="prose prose-lg text-secondary max-w-none">
          <p>
            Descubra a serenidade litorânea com exclusividade no <strong>Condomínio Costa Serena</strong> em Capão da Canoa. 
            Um empreendimento de alto padrão que une conforto, infraestrutura completa e a beleza incomparável do litoral norte gaúcho. 
            Residências projetadas para quem valoriza qualidade de vida, segurança e sofisticação a poucos metros do mar.
          </p>
        </article>
      </section>

      <div className="bg-secondary/5 py-8">
        <PropertyGrid />
      </div>

      <CTA />
      <Footer />
    </main>
  );
}
