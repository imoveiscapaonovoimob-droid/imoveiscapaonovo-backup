import { ListingPage } from "@/components/listings/ListingPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/imoveis-velas-da-marina",
  title: "Imóveis à Venda no Velas da Marina | Imóveis Capão Novo",
  description: "Imóveis no Velas da Marina e região, em Capão da Canoa (RS). Fale com o corretor para saber o que está disponível no litoral norte.",
});

export default function Page() {
  return (
    <ListingPage
      path="/imoveis-velas-da-marina"
      breadcrumb="Velas da Marina"
      heading="Imóveis à venda no Condomínio Velas da Marina"
      intro="Esta página reúne os imóveis que anunciamos no Condomínio Velas da Marina, em Capão da Canoa."
      match={({ title, location }) => /velas\s+da\s+marina/i.test(`${title} ${location}`)}
      noun={{ one: "imóvel no Velas da Marina", many: "imóveis no Velas da Marina" }}
      emptyText="Nenhum imóvel anunciado no Velas da Marina neste momento."
      sectionTitle="O que conferir antes de comprar em condomínio"
      checklist={[
        "Valor da taxa de condomínio e o que ela cobre.",
        "Regras internas para construir, reformar e alugar por temporada.",
        "Matrícula atualizada do imóvel no Registro de Imóveis.",
        "Débitos de condomínio e de IPTU.",
      ]}
      faq={[
        { q: "Não há anúncio no Velas da Marina. E agora?", a: "A lista muda conforme os imóveis entram e são vendidos. Conte ao corretor o que você procura para ser avisado." },
        { q: "Como visitar um imóvel no Velas da Marina?", a: "Escolha o imóvel e fale com o corretor pelo WhatsApp para combinar o dia e o horário." },
        { q: "É possível fazer permuta?", a: "Depende de cada proprietário. Os imóveis que aceitam permuta ou parcelamento são negociados caso a caso: conte ao corretor o que você tem a oferecer." },
      ]}
      whatsappText="Olá! Procuro um imóvel no Condomínio Velas da Marina."
    />
  );
}
