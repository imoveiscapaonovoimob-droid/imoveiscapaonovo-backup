import { ListingPage } from "@/components/listings/ListingPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/imoveis-terrasul",
  title: "Imóveis à Venda no Terrasul | Imóveis Capão Novo",
  description: "Casas e lotes no condomínio Terrasul e região, em Capão Novo (RS). Fale com o corretor para saber o que está disponível no litoral norte.",
});

export default function Page() {
  return (
    <ListingPage
      path="/imoveis-terrasul"
      breadcrumb="Terrasul"
      heading="Imóveis à venda no Condomínio Terrasul"
      intro="Esta página reúne os imóveis que anunciamos no Condomínio Terrasul, em Capão Novo."
      match={({ title, location }) => /terra\s*sul/i.test(`${title} ${location}`)}
      noun={{ one: "imóvel no Terrasul", many: "imóveis no Terrasul" }}
      emptyText="Nenhum imóvel anunciado no Terrasul neste momento."
      sectionTitle="O que conferir antes de comprar em condomínio"
      checklist={[
        "Valor da taxa de condomínio e o que ela cobre.",
        "Regras internas para construir, reformar e alugar por temporada.",
        "Matrícula atualizada do imóvel no Registro de Imóveis.",
        "Débitos de condomínio e de IPTU.",
      ]}
      faq={[
        { q: "Não há anúncio no Terrasul. E agora?", a: "A lista muda conforme os imóveis entram e são vendidos. Conte ao corretor o que você procura para ser avisado." },
        { q: "Como visitar um imóvel no Terrasul?", a: "Escolha o imóvel e fale com o corretor pelo WhatsApp para combinar o dia e o horário." },
        { q: "É possível fazer permuta?", a: "Depende de cada proprietário. Os imóveis que aceitam permuta ou parcelamento são negociados caso a caso: conte ao corretor o que você tem a oferecer." },
      ]}
      whatsappText="Olá! Procuro um imóvel no Condomínio Terrasul."
    />
  );
}
