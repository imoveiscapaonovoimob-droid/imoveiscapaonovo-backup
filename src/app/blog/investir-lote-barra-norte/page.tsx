import Link from "next/link";
import { TrendingUp, Wallet, Waves, Clock } from "lucide-react";
import {
  ArticleShell,
  articleMetadata,
  Conclusion,
  CriticalView,
  DirectAnswer,
  linkClass,
  Section,
} from "@/components/blog/ArticleShell";
import { BARRA_NORTE } from "@/lib/barra-norte";

const PATH = "/blog/investir-lote-barra-norte";
const TITLE = "Vale a pena investir em lote no Barra Norte? O que um corretor olharia antes de comprar";
const SUBTITLE = "Preço de lançamento, pagamento em 72 meses e os riscos que valem uma pergunta antes de reservar.";
const DESCRIPTION =
  "Como funciona o pagamento em 72 vezes do Oceano Barra Norte, por que bairros planejados costumam valorizar e quais riscos olhar antes de reservar um lote.";
const PUBLISHED = "2026-12-11";

export const metadata = articleMetadata({
  path: PATH,
  metaTitle: "Investir em lote no Barra Norte: vale a pena? Análise de um corretor | Imóveis Capão Novo",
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
      seal="Investimento · Lançamentos"
      heading={
        <>
          Vale a pena <span className="italic">investir em lote</span> no Barra Norte? O que um corretor olharia antes de
          comprar
        </>
      }
      cta={{
        title: "Quer simular o seu caso?",
        text: "Conte quanto pretende investir e montamos a simulação juntos, com a tabela de lançamento.",
        whatsappText: "Olá! Li o artigo sobre investir em lote no Barra Norte e gostaria de simular o meu caso.",
      }}
    >
      <DirectAnswer>
        Para quem pensa em médio e longo prazo, um lote no Oceano Barra Norte reúne três coisas que raramente aparecem
        juntas no litoral: preço de lançamento, pagamento diluído em 72 meses direto com a incorporadora e um bairro
        inteiro planejado em volta. O Oceano foi lançado em 10 de dezembro de 2026, com 422 lotes de 300 a 722 m² e
        valores a partir de R$ 394.990. Não é investimento de retorno rápido: a valorização de um bairro planejado
        acontece por etapas, à medida que ele sai do papel.
      </DirectAnswer>

      <Section number="1" icon={<TrendingUp size={20} className="text-secondary" />} title="Por que bairros planejados tendem a valorizar">
        <p>
          O preço de um terreno depende muito do que existe em volta dele. Num loteamento comum, o comprador aposta que
          a região vai melhorar. Num bairro planejado, o desenho já prevê onde ficam as praças, o comércio, os prédios e
          as ruas principais, e isso reduz a incerteza sobre o entorno.
        </p>
        <p>
          Na apresentação do lançamento, a DeMello citou como inspiração bairros como a Pedra Branca, em Palhoça (SC), e
          o Viva Park, às margens da BR-101 em Santa Catarina, dois exemplos de áreas planejadas que se tornaram
          endereços procurados. É uma referência de conceito, não uma promessa de resultado: cada mercado tem o seu
          ritmo.
        </p>
      </Section>

      <Section number="2" icon={<Wallet size={20} className="text-secondary" />} title="O que o pagamento em 72 vezes muda para o investidor">
        <p>
          A condição de lançamento do Oceano é dividida assim: 10% de entrada no ato, mais 5% em 30 dias, 60% em 70
          parcelas mensais e 25% em 6 reforços anuais. Não há juros de financiamento, mas o saldo é corrigido pelo
          INCC-M até a entrega e pelo IPCA depois.
        </p>
        <p>
          Na prática, quem tem o dinheiro aplicado não precisa resgatar tudo de uma vez. O desembolso inicial é de 15% do
          valor, e o restante é pago ao longo de seis anos, período em que o bairro deve começar a ganhar forma. A
          explicação de cada etapa está nas{" "}
          <a href={BARRA_NORTE.perguntas} className={linkClass}>12 perguntas e respostas sobre o Oceano Barra Norte</a>.
        </p>
      </Section>

      <Section number="3" icon={<Waves size={20} className="text-secondary" />} title="Preço de entrada: lote seco ou molhado?">
        <p>
          O lote seco é a entrada mais barata, a partir de R$ 394.990. O lote molhado, de frente para o lago, começa em
          R$ 529.990. Para quem compra pensando em revenda, a diferença pesa: o molhado costuma ser o mais disputado,
          mas o seco exige menos capital e, no Oceano, também tem acesso à orla esportiva na beira do lago.
        </p>
        <p>
          <a href={BARRA_NORTE.loteSecoOuMolhado} className={linkClass}>
            Comparamos os dois tipos de lote, com valores e fluxo de pagamento, neste artigo
          </a>.
        </p>
      </Section>

      <Section number="4" icon={<Clock size={20} className="text-secondary" />} title="Quem tende a ganhar mais: quem compra no começo">
        <p>
          Em lançamentos, os primeiros lotes vendidos costumam ser os mais bem posicionados e os de tabela inicial. Com
          o registro de incorporação já emitido, a DeMello abriu as reservas dos primeiros lotes logo após o lançamento.
          Quem entra agora escolhe posição e paga o preço de partida; quem entra depois tende a pagar a tabela
          reajustada e escolher entre o que sobrou.
        </p>
      </Section>

      <CriticalView
        title="Visão Crítica: os riscos que você precisa considerar"
        items={[
          "Prazo: o lote não gera renda enquanto a infraestrutura não for entregue. Conte com o dinheiro parado em obra por alguns anos.",
          "Correção: as parcelas sobem com o INCC-M. Em anos de inflação alta na construção, o valor final pago aumenta.",
          "Liquidez: revender um lote antes da entrega é possível, mas depende de haver comprador e das regras do contrato. Leia a cláusula de cessão de direitos.",
          "Ritmo do bairro: comércio, prédios e serviços chegam por etapas. A valorização acompanha esse ritmo.",
          "Custos depois da entrega: taxa de condomínio e IPTU passam a valer mesmo antes de você construir.",
        ]}
      />

      <Conclusion>
        <p>
          O lote no Barra Norte é uma aposta coerente para quem quer patrimônio no litoral com pagamento diluído e aceita
          esperar o bairro crescer. Capão da Canoa já vinha ganhando moradores fixos, como mostramos em{" "}
          <Link href="/blog/investir-capao-da-canoa" className={linkClass}>Por que investir em Capão da Canoa agora?</Link>,
          e o Barra Norte é a primeira resposta planejada a esse crescimento. Para conhecer o projeto completo, veja o{" "}
          <a href={BARRA_NORTE.guia} className={linkClass}>guia do bairro planejado Barra Norte</a>, e se quiser simular o
          seu caso, chame a gente no WhatsApp.
        </p>
        <p className="text-base italic">
          Lenine Kerber, corretor de imóveis, CRECI-RS 85.784F. Imóveis Capão Novo, imobiliária credenciada para a venda
          do Barra Norte.
        </p>
      </Conclusion>
    </ArticleShell>
  );
}
