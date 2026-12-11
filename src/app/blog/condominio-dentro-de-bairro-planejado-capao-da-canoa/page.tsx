import Link from "next/link";
import { Building2, Home, Map, Waves } from "lucide-react";
import {
  ArticleShell,
  articleMetadata,
  BulletList,
  Conclusion,
  CriticalView,
  DirectAnswer,
  linkClass,
  Section,
} from "@/components/blog/ArticleShell";
import { BARRA_NORTE } from "@/lib/barra-norte";

const PATH = "/blog/condominio-dentro-de-bairro-planejado-capao-da-canoa";
const TITLE = "Condomínio dentro de um bairro planejado: o que muda em relação aos condomínios do litoral";
const SUBTITLE = "Por que o Oceano Barra Norte foi pensado para quem vai morar o ano todo no litoral.";
const DESCRIPTION =
  "O Oceano Barra Norte é o primeiro condomínio do litoral pensado junto com um bairro inteiro. Veja o que isso muda em acesso, lazer, moradia o ano todo e valorização.";
const PUBLISHED = "2026-12-11";

export const metadata = articleMetadata({
  path: PATH,
  metaTitle: "Condomínio dentro de bairro planejado: o que muda no Oceano Barra Norte | Imóveis Capão Novo",
  title: TITLE,
  description: DESCRIPTION,
  published: PUBLISHED,
});

export default function Page() {
  return (
    <ArticleShell
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      published={PUBLISHED}
      subtitle={SUBTITLE}
      seal="Condomínios · Análise"
      heading={
        <>
          Condomínio dentro de um <span className="italic">bairro planejado</span>: o que muda em relação aos
          condomínios do litoral
        </>
      }
      cta={{
        title: "Quer conhecer o Oceano de perto?",
        text: "Fale com a nossa equipe para tirar dúvidas e reservar o seu lote.",
        whatsappText: "Olá! Li o artigo sobre condomínio dentro de bairro planejado e gostaria de conversar sobre o Oceano.",
      }}
    >
      <DirectAnswer>
        A maioria dos condomínios do litoral norte gaúcho foi feita como uma ilha: um portão, um muro e, do lado de
        fora, a estrada. O Oceano Barra Norte, lançado pela DeMello em dezembro de 2026, foi desenhado junto com um
        bairro inteiro em volta, com avenida, comércio, serviços e prédios previstos no mesmo projeto. Para quem quer
        morar o ano todo, e não só veranear, essa é a diferença principal.
      </DirectAnswer>

      <Section number="1" icon={<Building2 size={20} className="text-secondary" />} title="O modelo tradicional: condomínio isolado">
        <p>
          Os condomínios horizontais do litoral fizeram sucesso por oferecer segurança e lazer completo. O ponto fraco
          aparece fora da temporada: para comprar pão, ir ao banco ou levar o filho à escola, quase sempre é preciso
          pegar o carro e, muitas vezes, cruzar a Estrada do Mar. Isso funciona bem para a segunda casa, mas pesa para
          quem mora o ano inteiro.
        </p>
      </Section>

      <Section number="2" icon={<Map size={20} className="text-secondary" />} title="O modelo do Barra Norte: condomínio conectado">
        <p>
          No Barra Norte, o condomínio é uma parte do bairro, não o bairro todo. Pela apresentação do lançamento, os
          serviços e o comércio previstos ficam a cerca de um a um minuto e meio da portaria. O bairro está do lado do
          mar da Estrada do Mar, a 2 minutos da praia e a 1 minuto da Avenida Paraguassu, então ninguém precisa cruzar a
          rodovia para o dia a dia. Veja{" "}
          <a href={BARRA_NORTE.localizacao} className={linkClass}>
            onde fica o Barra Norte e as distâncias até a praia e o centro
          </a>.
        </p>
      </Section>

      <Section number="3" icon={<Waves size={20} className="text-secondary" />} title="O que muda dentro do Oceano">
        <p>
          O Oceano tem 28 hectares e 422 lotes, com lago e duas grandes ilhas de lotes molhados. Algumas escolhas do
          projeto respondem a problemas comuns em condomínios do litoral:
        </p>
        <BulletList
          items={[
            "Lazer espalhado: em vez de concentrar tudo num clube só, há praças, quadras e pequenas atividades distribuídas, de forma que todo lote fica perto de alguma estrutura.",
            "Lago para todos: a orla esportiva (futebol, beach tennis, tênis, padel, deck, playground e espaço pet) fica na beira do lago, então quem compra lote seco também usa a água.",
            "Festas sem visitantes circulando: os dois salões de festas ficam junto ao pórtico de entrada, com estacionamento próprio. Os convidados não precisam entrar no condomínio.",
            "Estrutura para morar: academia com vista para o lago, piscina térmica, quadras cobertas e lounge climatizado, pensados para uso também no inverno.",
          ]}
        />
        <p>
          Plantas, imagens e valores estão na{" "}
          <a href={BARRA_NORTE.oceano} className={linkClass}>página do condomínio Oceano Barra Norte</a>.
        </p>
      </Section>

      <Section number="4" icon={<Home size={20} className="text-secondary" />} title="Primeira moradia com padrão de segunda moradia">
        <p>
          A DeMello resumiu o Oceano como um produto de primeira moradia com os atributos que fizeram sucesso nos
          condomínios de veraneio. Segundo a incorporadora, no Isla, um dos seus condomínios já entregues, muitos
          compradores que entraram para investir agora estão construindo para morar. O Oceano parte dessa experiência,
          mas dentro de um bairro com serviços ao lado.
        </p>
      </Section>

      <Section number="5" icon={<Building2 size={20} className="text-secondary" />} title="Para quem cada modelo faz mais sentido">
        <BulletList
          items={[
            "Condomínio isolado de veraneio: para quem quer casa de praia, usa principalmente no verão e prioriza o lazer interno.",
            "Condomínio dentro de bairro planejado: para quem pensa em morar o ano todo, trabalhar de casa ou se aposentar no litoral, e quer serviços por perto sem abrir mão do condomínio fechado.",
            <>
              Terreno em rua aberta: para quem quer pagar menos e construir logo, como os terrenos que temos em Capão
              Novo. Comparamos essa opção com o Oceano na nossa{" "}
              <Link href="/blog/barra-norte-capao-da-canoa" className={linkClass}>análise do Barra Norte</Link>.
            </>,
          ]}
        />
      </Section>

      <CriticalView
        title="Visão Crítica"
        items={[
          "O bairro em volta ainda vai ser construído. No começo, o Oceano será a parte mais pronta do Barra Norte, e o comércio chega por etapas.",
          "A taxa de condomínio ainda não foi divulgada. Lazer completo tem custo, e vale perguntar a estimativa antes de reservar.",
          "\"Primeira moradia\" depende também de escola, saúde e transporte na região. Isso vale para todo o litoral, não só para o Barra Norte.",
        ]}
      />

      <Conclusion>
        <p>
          O Oceano não é só mais um condomínio de lotes: é a primeira peça de um bairro pensado para quem vai morar em
          Capão da Canoa. Se esse é o seu plano, vale conhecer o projeto de perto. As reservas dos primeiros lotes estão
          abertas, e você pode falar com a nossa equipe pelo WhatsApp ou pelo{" "}
          <a href={BARRA_NORTE.home} className={linkClass}>site de vendas do Barra Norte</a>.
        </p>
        <p className="text-base italic">
          Lenine Kerber, corretor de imóveis, CRECI-RS 85.784F. Imóveis Capão Novo, imobiliária credenciada para a venda
          do Barra Norte.
        </p>
      </Conclusion>
    </ArticleShell>
  );
}
