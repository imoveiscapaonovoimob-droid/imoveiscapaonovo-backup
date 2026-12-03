import { Header } from "@/components/layout/Header";
import { PropertyGrid } from "@/components/home/PropertyGrid";
import { CTA } from "@/components/home/CTA";
import { Footer } from "@/components/home/Footer";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/shared/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/imoveis-velas-da-marina",
  title: "Imóveis à Venda no Velas da Marina | Imóveis Capão Novo",
  description: "Imóveis no Velas da Marina e região, em Capão da Canoa (RS). Fale com o corretor para saber o que está disponível no litoral norte.",
});

export default function Page() {
  return (
    <main className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: "Velas da Marina", path: "/imoveis-velas-da-marina" }]} />
      <Header />
      <section className="pt-32 pb-8 px-6 lg:px-10 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">
          Condomínio Velas da Marina
        </h1>
        <article className="prose prose-lg text-secondary max-w-none">
          <p>
            Experimente o puro estilo de vida sofisticado e náutico. Conheça e reserve exclusividades dos <strong>imóveis de alto luxo no Velas da Marina</strong>. Uma marina à disposição, praias artificiais particulares, quadras de esporte premium num projeto incomparável de requinte litorâneo no sul do Brasil.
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
