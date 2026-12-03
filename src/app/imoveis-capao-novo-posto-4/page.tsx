import { Header } from "@/components/layout/Header";
import { PropertyGrid } from "@/components/home/PropertyGrid";
import { CTA } from "@/components/home/CTA";
import { Footer } from "@/components/home/Footer";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/shared/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/imoveis-capao-novo-posto-4",
  title: "Imóveis à Venda no Posto 4, Capão Novo | Imóveis Capão Novo",
  description: "Imóveis à venda no Posto 4 e em Capão Novo, Capão da Canoa (RS). Veja fotos e preços e fale com o corretor que atende na região.",
});

export default function Page() {
  return (
    <main className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: "Posto 4", path: "/imoveis-capao-novo-posto-4" }]} />
      <Header />
      <section className="pt-32 pb-8 px-6 lg:px-10 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">
          Imóveis Capão Novo Posto 4
        </h1>
        <article className="prose prose-lg text-secondary max-w-none">
          <p>
            O prestígio e a tranquilidade no coração do litoral. Descubra nossas seleções premium de <strong>imóveis Capão Novo Posto 4</strong> e faça um negócio seguro e garantido na faixa de areia mais desejada.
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
