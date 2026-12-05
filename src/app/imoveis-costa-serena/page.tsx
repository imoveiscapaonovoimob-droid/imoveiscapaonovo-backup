import { ListingPage } from "@/components/listings/ListingPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/imoveis-costa-serena",
  title: "Imóveis à Venda no Costa Serena | Imóveis Capão Novo",
  description: "Imóveis no Condomínio Costa Serena e região, em Capão da Canoa (RS). Fale com o corretor para saber o que está disponível no litoral norte.",
  keywords: ["imóveis Costa Serena", "condomínio Costa Serena Capão da Canoa", "imóveis litoral norte rs", "apartamentos alto padrão Capão da Canoa"],
});

export default function Page() {
  return (
    <ListingPage
      path="/imoveis-costa-serena"
      breadcrumb="Costa Serena"
      heading="Imóveis à venda no Condomínio Costa Serena"
      intro="Esta página reúne os imóveis que anunciamos no Condomínio Costa Serena, em Capão da Canoa."
      match={({ title, location }) => /costa\s*serena/i.test(`${title} ${location}`)}
      noun={{ one: "imóvel no Costa Serena", many: "imóveis no Costa Serena" }}
      emptyText="Nenhum imóvel anunciado no Costa Serena neste momento."
      sectionTitle="O que conferir antes de comprar em condomínio"
      checklist={[
        "Valor da taxa de condomínio e o que ela cobre.",
        "Regras internas para construir, reformar e alugar por temporada.",
        "Matrícula atualizada do imóvel no Registro de Imóveis.",
        "Débitos de condomínio e de IPTU.",
      ]}
      faq={[
        { q: "Não há anúncio no Costa Serena. E agora?", a: "A lista muda conforme os imóveis entram e são vendidos. Conte ao corretor o que você procura para ser avisado." },
        { q: "Como visitar um imóvel no Costa Serena?", a: "Escolha o imóvel e fale com o corretor pelo WhatsApp para combinar o dia e o horário." },
        { q: "É possível fazer permuta?", a: "Depende de cada proprietário. Os imóveis que aceitam permuta ou parcelamento são negociados caso a caso: conte ao corretor o que você tem a oferecer." },
      ]}
      whatsappText="Olá! Procuro um imóvel no Condomínio Costa Serena."
    />
  );
}
