import { ListingPage } from "@/components/listings/ListingPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/imoveis-capao-novo-posto-5",
  title: "Imóveis à Venda no Posto 5, Capão Novo | Imóveis Capão Novo",
  description: "Imóveis à venda no Posto 5 de Capão Novo, Capão da Canoa (RS). Veja fotos e preços e fale com o corretor que atende na região.",
  keywords: ["imóveis posto 5 capão novo", "apartamentos posto 5", "investimento imobiliário capão novo", "posto 5 capão da canoa"],
});

export default function Page() {
  return (
    <ListingPage
      path="/imoveis-capao-novo-posto-5"
      breadcrumb="Posto 5"
      heading="Imóveis à venda no Posto 5, Capão Novo"
      intro="Aqui estão só os imóveis que anunciamos no Posto 5 de Capão Novo, em Capão da Canoa."
      match={({ title, location }) => /posto\s*0?5(?!\d)/i.test(`${title} ${location}`)}
      noun={{ one: "imóvel no Posto 5", many: "imóveis no Posto 5" }}
      emptyText="Nenhum imóvel anunciado no Posto 5 neste momento."
      sectionTitle="O que conferir antes de comprar no Posto 5"
      checklist={[
        "A distância até o mar, medida no próprio endereço.",
        "Matrícula atualizada do imóvel no Registro de Imóveis.",
        "Débitos de IPTU e de condomínio, quando houver.",
        "O que fica no imóvel: móveis, eletrodomésticos e vaga de garagem.",
      ]}
      faq={[
        { q: "Como visitar um imóvel no Posto 5?", a: "Escolha o imóvel e fale com o corretor pelo WhatsApp para combinar o dia e o horário." },
        { q: "É possível fazer permuta?", a: "Depende de cada proprietário. Os imóveis que aceitam permuta ou parcelamento são negociados caso a caso: conte ao corretor o que você tem a oferecer." },
      ]}
      whatsappText="Olá! Procuro um imóvel no Posto 5 de Capão Novo."
    />
  );
}
