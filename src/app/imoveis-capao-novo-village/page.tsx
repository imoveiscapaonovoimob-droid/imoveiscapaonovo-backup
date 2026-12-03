import { Header } from "@/components/layout/Header";
import { PropertyGrid } from "@/components/home/PropertyGrid";
import { CTA } from "@/components/home/CTA";
import { Footer } from "@/components/home/Footer";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/shared/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/imoveis-capao-novo-village",
  title: "Imóveis à Venda no Capão Novo Village | Imóveis Capão Novo",
  description: "Imóveis à venda no Village e em Capão Novo, Capão da Canoa (RS). Veja fotos e preços e fale com o corretor que atende na região.",
});

export default function Page() {
  return (
    <main className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: "Village", path: "/imoveis-capao-novo-village" }]} />
      <Header />
      <section className="pt-32 pb-8 px-6 lg:px-10 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">
          Capão Novo Village
        </h1>
        <article className="prose prose-lg text-secondary max-w-none">
          <p>
            Beleza natural e um requinte intocável. Os <strong>imóveis no Capão Novo Village</strong> entregam mais do que moradia, entregam a segurança de um ecossistema projetado do zero para famílias com o padrão de exigência inegociável. 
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
