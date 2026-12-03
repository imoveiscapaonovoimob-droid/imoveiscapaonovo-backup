import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/home/Footer";
import { Blog } from "@/components/home/Blog";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/shared/Breadcrumbs";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Blog sobre Capão Novo e Capão da Canoa",
  description: "Artigos sobre bairros, condomínios, mercado imobiliário e a vida no litoral de Capão Novo e Capão da Canoa (RS).",
});

export default function Page() {
  return (
    <main className="min-h-screen">
      <BreadcrumbJsonLd items={[{ name: "Blog", path: "/blog" }]} />
      <Header />
      <section className="pt-32 pb-8 px-6 lg:px-10 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">
          Guia Oficial Capão Novo
        </h1>
        <article className="prose prose-lg text-secondary max-w-none">
          <p>
            Explore artigos, análises do mercado aquecido do ramo de propriedades de luxo, guias práticos e informações minuciosas que respondem o porquê morar ou investir nas praias de Capão é uma decisão sólida e incomparável.
          </p>
        </article>
      </section>

      <div className="bg-white py-4">
        <Blog />
      </div>

      <Footer />
    </main>
  );
}
