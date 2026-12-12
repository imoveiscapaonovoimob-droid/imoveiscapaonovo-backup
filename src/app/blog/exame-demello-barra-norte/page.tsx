import Link from "next/link";
import { Wheat, MapPin, Clock, Eye } from "lucide-react";
import {
  ArticleShell,
  articleMetadata,
  BulletList,
  Conclusion,
  DirectAnswer,
  linkClass,
  Section,
} from "@/components/blog/ArticleShell";

const PATH = "/blog/exame-demello-barra-norte";
const TITLE = "Exame destaca a DeMello: do arroz ao bairro planejado de Capão da Canoa";
const SUBTITLE = "O que a reportagem revela sobre o Barra Norte e por que ela interessa a quem está de olho no Oceano.";
const DESCRIPTION =
  "A Exame contou como a DeMello saiu do arroz para o mercado imobiliário. O que a reportagem diz sobre o Barra Norte e o que isso significa para quem pensa no Oceano.";
const PUBLISHED = "2026-12-12";
const IMAGE_ALT = "Barra Norte, bairro planejado da DeMello em Capão da Canoa (imagem ilustrativa)";
const EXAME_URL =
  "https://exame.com/negocios/esta-familia-gaucha-comecou-plantando-arroz-e-agora-ergue-bairro-de-r-1-bilhao-no-litoral/";
const VENDAS = "https://barranortecapaovendas.com.br";

export const metadata = articleMetadata({
  path: PATH,
  metaTitle: "Exame destaca DeMello e o Barra Norte, em Capão da Canoa | Imóveis Capão Novo",
  title: TITLE,
  description: DESCRIPTION,
  published: PUBLISHED,
  imageAlt: IMAGE_ALT,
});

export default function Page() {
  return (
    <ArticleShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      published={PUBLISHED}
      subtitle={SUBTITLE}
      seal="Na mídia · Lançamentos"
      imageAlt={IMAGE_ALT}
      newsCitation={EXAME_URL}
      heading={
        <>
          Exame destaca a DeMello: <span className="italic">do arroz ao bairro planejado</span> de Capão da Canoa
        </>
      }
      cta={{
        title: "Quer reservar um lote no Oceano?",
        text: "Fale com a Imóveis Capão Novo pelo WhatsApp.",
        whatsappText: "Olá! Li a notícia da Exame sobre o Barra Norte e quero reservar um lote no Oceano.",
      }}
    >
      <DirectAnswer>
        A Exame publicou em 11 de dezembro de 2026 uma reportagem sobre a DeMello Incorporações, empresa de uma família
        gaúcha que começou no cultivo de arroz e hoje desenvolve o Barra Norte, bairro planejado no norte de Capão da
        Canoa. Segundo a revista, o bairro tem potencial para ocupar 1,4 milhão de m² e superar R$ 1 bilhão em vendas.
        Para quem avalia um lote, o dado mais útil é outro: o Isla, condomínio anterior da incorporadora, foi vendido
        por inteiro ainda no pré-lançamento.
      </DirectAnswer>

      <Section number="1" icon={<Wheat size={20} className="text-secondary" />} title="Quem é a DeMello, segundo a Exame">
        <p>
          A reportagem conta a trajetória da família Mello, que trocou a lavoura de arroz pelo desenvolvimento urbano. A
          incorporadora soma mais de 24 empreendimentos, entregas em mais de 12 municípios e 7 milhões de m² em
          terrenos para os próximos anos, com planos de expansão para Santa Catarina e para a Praia de Pipa, no Rio
          Grande do Norte. Entre os marcos citados está o Santorini, bairro aberto em Xangri-lá lançado em 2017. É o
          perfil de uma empresa que trabalha com bairros inteiros, não com loteamentos isolados.
        </p>
      </Section>

      <Section number="2" icon={<MapPin size={20} className="text-secondary" />} title="O que a reportagem diz sobre o Barra Norte">
        <BulletList
          items={[
            "O bairro tem potencial para ocupar 1,4 milhão de m² no norte de Capão da Canoa, a 900 metros do mar. A primeira fase ocupa 50 hectares, com acessos pela Estrada do Mar e pela Avenida Paraguassu.",
            "A projeção é de superar R$ 1 bilhão em vendas. Só a urbanização da primeira fase e do primeiro condomínio receberá mais de R$ 150 milhões em investimento.",
            "Os terrenos destinados a prédios poderão ser vendidos ou permutados com construtoras locais, dentro das diretrizes urbanísticas do projeto, o que prepara a chegada de moradores e comércio.",
            "O Oceano Barra Norte, novo condomínio de terrenos, tem 422 lotes e valor geral de vendas estimado em R$ 230 milhões.",
          ]}
        />
      </Section>

      <Section number="3" icon={<Clock size={20} className="text-secondary" />} title="Por que isso importa para quem pensa no Oceano">
        <p>
          Em lançamento, o histórico da incorporadora pesa tanto quanto o projeto. No Isla, a Exame relata praticamente
          quatro interessados para cada lote, e o condomínio foi vendido por inteiro ainda no pré-lançamento. O Oceano
          foi lançado em 10 de dezembro, com o registro de incorporação já emitido, e as reservas dos primeiros lotes
          estão abertas. Os lotes mais bem posicionados, de frente para o lago e perto do club house, costumam ser os
          primeiros a sair.
        </p>
        <p>
          Para ver localização, lazer e condições do condomínio, acesse a{" "}
          <a href={`${VENDAS}/oceano.html`} className={linkClass}>página do Oceano Barra Norte</a>. As outras
          reportagens sobre o bairro, da GZH ao Jornal do Comércio, estão reunidas em{" "}
          <a href={`${VENDAS}/noticias-barra-norte.html`} className={linkClass}>Barra Norte na imprensa</a>.
        </p>
      </Section>

      <Section number="4" icon={<Eye size={20} className="text-secondary" />} title="Um cuidado na leitura">
        <p>
          Os números de vendas e de área foram informados pela própria incorporadora à revista e, no caso do bairro, são
          projeções de potencial, não vendas realizadas. Eles mostram ambição e tração comercial, mas não garantem
          valorização futura. Antes de reservar, compare tabela, posição do lote e condições de pagamento com um
          corretor.
        </p>
      </Section>

      <Conclusion>
        <p>
          A reportagem da Exame confirma o que o mercado de Capão já vinha percebendo: o Barra Norte virou um dos
          principais projetos imobiliários da região. Se o Isla serve de referência, o momento de escolher lote no
          Oceano é agora, no começo das reservas. Leia também a nossa{" "}
          <Link href="/blog/barra-norte-capao-da-canoa" className={linkClass}>análise completa do Barra Norte</Link>.
        </p>
        <p className="text-base">
          Fonte: reportagem de Daniel Giussani na{" "}
          <a href={EXAME_URL} target="_blank" rel="noopener" className={linkClass}>Exame, 11/12/2026</a>.
        </p>
        <p className="text-base italic">
          Lenine Kerber, corretor de imóveis, CRECI-RS 85.784F. Imóveis Capão Novo, imobiliária credenciada para a venda
          do Barra Norte.
        </p>
      </Conclusion>
    </ArticleShell>
  );
}
