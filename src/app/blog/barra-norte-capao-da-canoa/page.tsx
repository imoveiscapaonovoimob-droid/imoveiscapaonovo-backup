import Link from "next/link";
import { Building2, Map, Waves, Scale, FileCheck, Info } from "lucide-react";
import {
  ArticleShell,
  articleMetadata,
  BulletList,
  Conclusion,
  CriticalView,
  DirectAnswer,
  linkClass,
  Section,
  Table,
} from "@/components/blog/ArticleShell";
import { BARRA_NORTE } from "@/lib/barra-norte";

const PATH = "/blog/barra-norte-capao-da-canoa";
const TITLE = "Barra Norte em Capão da Canoa: o novo bairro planejado visto por um corretor";
const SUBTITLE =
  "O primeiro bairro planejado de Capão da Canoa, analisado por quem vende imóveis no litoral norte todos os dias.";
const DESCRIPTION =
  "O que é o Barra Norte, onde fica, quanto custam os lotes do Oceano e como se compara a um terreno em Capão Novo. Análise de um corretor do litoral norte.";
const PUBLISHED = "2026-12-03";
const MODIFIED = "2026-12-11";

export const metadata = articleMetadata({
  path: PATH,
  metaTitle: "Barra Norte, Capão da Canoa: o novo bairro planejado",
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
      modified={MODIFIED}
      subtitle={SUBTITLE}
      seal="Lançamentos · Análise"
      heading={
        <>
          Barra Norte em <span className="italic">Capão da Canoa</span>: o novo bairro planejado visto por um corretor
        </>
      }
      cta={{
        title: "Quer conversar sobre o Barra Norte?",
        text: "Fale com a gente para entender o que você procura e comparar as opções.",
        whatsappText: "Olá! Li o artigo sobre o Barra Norte e gostaria de conversar.",
      }}
    >
      <DirectAnswer>
        O Barra Norte é um bairro planejado da DeMello Incorporações na entrada norte de Capão da Canoa, entre a
        Estrada do Mar e a Avenida Paraguassu, a cerca de 900 metros da praia. O primeiro produto é o Oceano Barra
        Norte, lançado em dezembro de 2026 e com reservas abertas: um condomínio fechado com 422 lotes a partir de
        300 m², com valores iniciais de R$ 394.990 (lote seco) e R$ 529.990 (lote molhado) e parcelamento direto com a
        incorporadora. Para quem quer construir em condomínio com lazer pronto e pagar em parcelas, é uma das opções
        mais relevantes do litoral norte em 2026.
      </DirectAnswer>

      {/* Destaque: lançamento */}
      <div className="flex gap-4 rounded-lg border-2 border-primary bg-nevoa p-6 sm:p-8 mb-16">
        <Info size={22} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-primary text-base font-sans leading-relaxed">
          <strong>O Oceano Barra Norte foi lançado em 10 de dezembro de 2026, com o registro de incorporação já
          emitido.</strong> As reservas dos primeiros e mais bem posicionados lotes estão abertas. Os valores citados
          neste texto são os valores &ldquo;a partir de&rdquo; da tabela de lançamento e podem mudar.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-2xl sm:text-3xl font-serif text-primary leading-tight tracking-tighter mb-6">
          Por que a Imóveis Capão Novo faz parte da equipe de vendas do Barra Norte
        </h2>
        <div className="space-y-4 text-primary/75 font-serif text-base sm:text-lg leading-relaxed">
          <p>
            A Imóveis Capão Novo integra a equipe de imobiliárias credenciadas para a venda do Barra Norte, e está
            entre as primeiras da região a lançar um site especializado no bairro, com base nas informações divulgadas
            pela DeMello. A ideia é simples: reunir num só lugar informações corretas sobre o bairro e o Oceano, e
            atender quem quer comprar desde o primeiro dia.
          </p>
          <p>
            Decidimos fazer parte dessa força de vendas por um motivo prático: nós moramos e trabalhamos em Capão Novo,
            bem perto de onde o novo bairro está sendo implantado. Isso nos dá acesso fácil para receber o cliente,
            levar até a área e mostrar o entorno com calma, e também para acompanhar de perto cada etapa das obras e
            repassar essa evolução para quem está acompanhando o projeto. Para quem mora longe, ter alguém de confiança
            perto do empreendimento faz diferença.
          </p>
          <p>
            No dia a dia, continuamos trabalhando principalmente com imóveis prontos em Capão Novo. Por isso este texto
            é a nossa leitura honesta do projeto, com o que já se sabe e com o que ainda falta saber.
          </p>
        </div>
      </section>

      <Section number="1" icon={<Building2 size={20} className="text-secondary" />} title="Um bairro inteiro, não só um condomínio">
        <p>
          A maior parte dos lançamentos do litoral é um prédio ou um condomínio isolado. O Barra Norte é diferente: é um
          bairro desenhado do zero, com condomínios horizontais, áreas reservadas para prédios de construtoras da região
          e ruas pensadas para quem anda a pé, ligadas a praças e com comércio no térreo.
        </p>
        <p>
          Na prática, isso significa que quem compra no primeiro condomínio está comprando também o entorno que vai se
          formar nos próximos anos: comércio, serviços e novos vizinhos dentro do mesmo planejamento. Todas as
          informações e a apresentação do projeto estão reunidas no{" "}
          <a href={BARRA_NORTE.home} className={linkClass}>site de vendas do Barra Norte</a>, mantido pela nossa equipe.
        </p>
      </Section>

      <Section number="2" icon={<Map size={20} className="text-secondary" />} title="A localização: a nova entrada norte de Capão">
        <p>
          O ponto que mais chama a atenção de quem conhece a cidade é a nova avenida transversal prevista no projeto,
          ligando o mar à Estrada do Mar. Ela cria uma segunda entrada para Capão da Canoa pelo lado norte, hoje
          concentrada no centro.
        </p>
        <p>
          Para quem vem de Porto Alegre pela Freeway e pela Estrada do Mar, isso quer dizer chegar ao bairro sem
          atravessar o centro no verão. E o bairro fica do lado do mar da Estrada do Mar, então não é preciso cruzar a
          rodovia para ir à praia. Distâncias, mapa e acessos estão detalhados na página de{" "}
          <a href={BARRA_NORTE.localizacao} className={linkClass}>localização do Barra Norte</a>.
        </p>
      </Section>

      <Section number="3" icon={<Waves size={20} className="text-secondary" />} title="O Oceano: o primeiro condomínio">
        <p>
          O Oceano Barra Norte é o primeiro produto do bairro: 422 lotes em condomínio fechado, com terrenos a partir de
          300 m². O destaque é a orla esportiva interna, com campo de futebol, quadras de beach tennis, tênis e padel,
          deck, quiosque, playground e espaço pet.
        </p>
        <p>Os valores iniciais da tabela de lançamento são:</p>
        <Table
          head={["Tipo de lote", "A partir de"]}
          rows={[
            ["Lote seco", "R$ 394.990"],
            ["Lote molhado (de frente para a água)", "R$ 529.990"],
          ]}
        />
        <p>
          Tire as dúvidas mais comuns sobre o lançamento nas{" "}
          <a href={BARRA_NORTE.perguntas} className={linkClass}>perguntas e respostas do Oceano</a>.
        </p>
        <p>
          A condição de lançamento é de 10% de entrada no ato, 5% em 30 dias, 60% em 70 parcelas mensais e 25% em 6
          reforços anuais, com correção pelo INCC-M até a entrega e IPCA depois. Plantas, fotos e a condição atualizada
          ficam na página dos{" "}
          <a href={BARRA_NORTE.oceano} className={linkClass}>lotes do Oceano Barra Norte</a>.
        </p>
      </Section>

      <Section number="4" icon={<Scale size={20} className="text-secondary" />} title="Lote no Barra Norte ou terreno em Capão Novo?">
        <p>
          Essa é a pergunta que mais ouvimos, e a resposta depende do que você quer. Comparando com os terrenos que
          temos hoje à venda em Capão Novo:
        </p>
        <Table
          head={["", "Terreno em Capão Novo", "Lote no Oceano Barra Norte"]}
          rows={[
            ["Preço de referência", "a partir de R$ 170 mil (300 m² no Village)", "a partir de R$ 394.990"],
            ["Pagamento", "à vista ou negociado com o proprietário", "parcelado direto com a incorporadora, em 72 meses"],
            ["Quando dá para construir", "já, em área consolidada", "após a entrega da infraestrutura do condomínio"],
            ["Segurança e lazer", "os da rua e do bairro", "condomínio fechado com orla esportiva"],
            ["Perfil", "quem quer pagar menos e construir logo", "quem quer condomínio, lazer e pagar ao longo da obra"],
          ]}
        />
        <p>
          Não existe opção melhor para todo mundo. O terreno em Capão Novo costuma fazer sentido para quem tem o valor
          disponível e quer construir no próximo verão. O Barra Norte faz mais sentido para quem prefere condomínio
          fechado e precisa diluir o pagamento. Se você está nesse segundo perfil, vale reservar logo, porque os lotes
          mais bem posicionados são os primeiros a sair. Veja os{" "}
          <Link href="/terrenos-capao-novo" className={linkClass}>terrenos à venda em Capão Novo</Link> para comparar.
        </p>
      </Section>

      <Section number="5" icon={<FileCheck size={20} className="text-secondary" />} title="Como funciona a compra nesta fase">
        <p>
          O Oceano foi lançado em 10 de dezembro de 2026, com o registro de incorporação emitido, e o plantão de vendas
          da DeMello fica na Av. Paraguassu, 3253. Na prática, você escolhe o lote, faz a reserva e assina o contrato
          com a incorporadora, com o acompanhamento do seu corretor.
        </p>
        <p>
          O passo a passo completo, com documentos e as dúvidas mais comuns, está no guia de{" "}
          <a href={BARRA_NORTE.comoComprar} className={linkClass}>como comprar um lote no Barra Norte</a>.
        </p>
      </Section>

      <CriticalView
        title="Visão Crítica: o que ainda não se sabe"
        intro="Como em todo lançamento, há pontos em aberto que o comprador deve acompanhar:"
        items={[
          "O prazo de entrega da infraestrutura do condomínio.",
          "O valor da taxa de condomínio do Oceano ainda não foi informado.",
          "Bairros planejados levam anos para ficarem completos; o comércio e os prédios vêm por etapas.",
        ]}
        outro="Nenhum desses pontos é motivo para descartar o projeto, mas todos merecem uma pergunta direta antes de assinar."
      />

      <Conclusion>
        <p>
          Capão da Canoa cresceu 51% entre 2010 e 2022 e está deixando de ser só cidade de veraneio, como mostramos em{" "}
          <Link href="/blog/investir-capao-da-canoa" className={linkClass}>Por que investir em Capão da Canoa agora?</Link>.
          O Barra Norte Capão da Canoa é a primeira resposta planejada a esse crescimento, em vez de prédios soltos.
        </p>
        <p>
          Se você quer conhecer os lotes e fazer a sua reserva, acesse o{" "}
          <a href={BARRA_NORTE.home} className={linkClass}>site de vendas do Barra Norte</a>. E se preferir comparar com
          imóveis prontos em Capão Novo, fale com a gente no WhatsApp. A conversa é a mesma: entender o que você procura
          e indicar o caminho certo.
        </p>
        <p>
          Se você pensa no lote como investimento, leia também{" "}
          <Link href="/blog/investir-lote-barra-norte" className={linkClass}>Vale a pena investir em lote no Barra Norte?</Link>.
          E se o plano é morar o ano todo, veja{" "}
          <Link href="/blog/condominio-dentro-de-bairro-planejado-capao-da-canoa" className={linkClass}>
            o que muda num condomínio dentro de um bairro planejado
          </Link>.
        </p>
        <p className="text-base italic">
          Lenine Kerber, corretor de imóveis, CRECI-RS 85.784F. Imóveis Capão Novo.
        </p>
      </Conclusion>
    </ArticleShell>
  );
}
