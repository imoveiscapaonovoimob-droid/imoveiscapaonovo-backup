import { Header } from "@/components/layout/Header";
import { PropertyGrid } from "@/components/home/PropertyGrid";
import { CTA } from "@/components/home/CTA";
import { Footer } from "@/components/home/Footer";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/shared/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/imoveis-terrasul",
  title: "Imóveis à Venda no Terrasul | Imóveis Capão Novo",
  description: "Casas e lotes no condomínio Terrasul e região, em Capão Novo (RS). Fale com o corretor para saber o que está disponível no litoral norte.",
});

export default function Page() {
  return (
    <main className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: "Terrasul", path: "/imoveis-terrasul" }]} />
      <Header />
      <section className="pt-32 pb-8 px-6 lg:px-10 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">
          Condomínio Terrasul
        </h1>
        <article className="prose prose-lg text-secondary max-w-none">
          <p>
            Viver no <strong>Condomínio Terrasul</strong> é escolher o refúgio perfeito sem abrir mão da segurança e do lazer completo. Imóveis alto padrão e lotes na medida certa para construir sua história em Capão Novo.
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
