import { ListingPage } from "@/components/listings/ListingPage";
import { pageMetadata } from "@/lib/seo";
import { BARRA_NORTE } from "@/lib/barra-norte";

export const metadata = pageMetadata({
  path: "/terrenos-capao-novo",
  title: "Terrenos à Venda em Capão Novo | Imóveis Capão Novo",
  description: "Terrenos e lotes à venda em Capão Novo, Capão da Canoa (RS), para construir ou investir no litoral. Veja preços e fale com o corretor.",
  keywords: ["terrenos capão novo", "lotes capão novo", "terrenos em condomínio fechado litoral", "comprar terreno litoral rs"],
});

export default function Page() {
  return (
    <ListingPage
      path="/terrenos-capao-novo"
      breadcrumb="Terrenos"
      heading="Terrenos e lotes à venda em Capão Novo"
      intro="Aqui estão só os terrenos e lotes que anunciamos, para quem quer construir ou investir no litoral."
      match={({ category }) => category?.toLowerCase() === 'terreno'}
      noun={{ one: "terreno", many: "terrenos" }}
      emptyText="Nenhum terreno anunciado neste momento."
      sectionTitle="O que conferir antes de comprar um terreno"
      checklist={[
        "Matrícula atualizada no Registro de Imóveis.",
        "O que a prefeitura de Capão da Canoa permite construir no lote: recuos, altura e restrições ambientais.",
        "Se há água, energia e solução de esgoto disponíveis no local.",
        "Débitos de IPTU e, em condomínio, da taxa mensal.",
      ]}
      faq={[
        { q: "Terreno em condomínio fechado ou em loteamento aberto?", a: "O loteamento aberto costuma dar mais liberdade e não tem taxa mensal. O condomínio fechado cobra taxa e tem regras próprias, em troca da estrutura que oferece. Compare os dois custos antes de decidir." },
        { q: "Posso construir logo depois de comprar?", a: "A obra depende de projeto aprovado na prefeitura e, em condomínio, também das regras internas. Confirme isso antes de fechar negócio." },
        { q: "A documentação é igual em todos os terrenos?", a: "Não. A situação varia de um lote para outro. Peça a matrícula atualizada antes de assinar qualquer contrato." },
      ]}
      whatsappText="Olá! Procuro um terreno em Capão Novo."
    >
      {/* Barra Norte */}
      <section className="wrap py-12">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-linha bg-nevoa p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h2 className="mb-2 text-2xl md:text-3xl">Procurando lote em condomínio fechado?</h2>
            <p className="max-w-[62ch] text-texto">
              O Oceano Barra Norte, primeiro condomínio do novo bairro planejado de Capão da Canoa, terá 422 lotes a partir
              de 300 m², com parcelamento direto. Está em pré-lançamento, com lista VIP aberta.
            </p>
          </div>
          <a href={BARRA_NORTE.home} className="btn btn-solid shrink-0">Conhecer o Barra Norte</a>
        </div>
      </section>
    </ListingPage>
  );
}
