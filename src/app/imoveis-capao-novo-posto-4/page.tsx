import { ListingPage } from "@/components/listings/ListingPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/imoveis-capao-novo-posto-4",
  title: "Imóveis à Venda no Posto 4, Capão Novo | Imóveis Capão Novo",
  description: "Imóveis à venda no Posto 4 de Capão Novo, Capão da Canoa (RS). Veja fotos e preços e fale com o corretor que atende no próprio Posto 4.",
});

export default function Page() {
  return (
    <ListingPage
      path="/imoveis-capao-novo-posto-4"
      breadcrumb="Posto 4"
      heading="Imóveis à venda no Posto 4, Capão Novo"
      intro="Aqui estão só os imóveis que anunciamos no Posto 4. Nosso endereço é no próprio Posto 4, na Rua das Sempre-Vivas, 3813."
      match={({ title, location }) => /posto\s*0?4(?!\d)/i.test(`${title} ${location}`)}
      noun={{ one: "imóvel no Posto 4", many: "imóveis no Posto 4" }}
      emptyText="Nenhum imóvel anunciado no Posto 4 neste momento."
      sectionTitle="O que conferir antes de comprar no Posto 4"
      checklist={[
        "A distância até o mar, medida no próprio endereço.",
        "Matrícula atualizada do imóvel no Registro de Imóveis.",
        "Débitos de IPTU e de condomínio, quando houver.",
        "O que fica no imóvel: móveis, eletrodomésticos e vaga de garagem.",
      ]}
      faq={[
        { q: "Como visitar um imóvel no Posto 4?", a: "Escolha o imóvel e fale com o corretor pelo WhatsApp para combinar o dia e o horário." },
        { q: "É possível fazer permuta?", a: "Depende de cada proprietário. Os imóveis que aceitam permuta ou parcelamento são negociados caso a caso: conte ao corretor o que você tem a oferecer." },
      ]}
      whatsappText="Olá! Procuro um imóvel no Posto 4 de Capão Novo."
    />
  );
}
