import { ListingPage } from "@/components/listings/ListingPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/imoveis-capao-novo-village",
  title: "Imóveis à Venda no Capão Novo Village | Imóveis Capão Novo",
  description: "Imóveis à venda no Capão Novo Village, Capão da Canoa (RS). Veja fotos e preços e fale com o corretor que atende na região.",
});

export default function Page() {
  return (
    <ListingPage
      path="/imoveis-capao-novo-village"
      breadcrumb="Village"
      heading="Imóveis à venda no Capão Novo Village"
      intro="Aqui estão só os imóveis que anunciamos no Capão Novo Village, em Capão da Canoa."
      match={({ title, location }) => /village/i.test(`${title} ${location}`)}
      noun={{ one: "imóvel no Village", many: "imóveis no Village" }}
      emptyText="Nenhum imóvel anunciado no Village neste momento."
      sectionTitle="O que conferir antes de comprar no Village"
      checklist={[
        "A distância até o mar, medida no próprio endereço.",
        "Matrícula atualizada do imóvel no Registro de Imóveis.",
        "Débitos de IPTU e de condomínio, quando houver.",
        "O que fica no imóvel: móveis, eletrodomésticos e vaga de garagem.",
      ]}
      faq={[
        { q: "Como visitar um imóvel no Village?", a: "Escolha o imóvel e fale com o corretor pelo WhatsApp para combinar o dia e o horário." },
        { q: "É possível fazer permuta?", a: "Depende de cada proprietário. Os imóveis que aceitam permuta ou parcelamento são negociados caso a caso: conte ao corretor o que você tem a oferecer." },
      ]}
      whatsappText="Olá! Procuro um imóvel no Capão Novo Village."
    />
  );
}
