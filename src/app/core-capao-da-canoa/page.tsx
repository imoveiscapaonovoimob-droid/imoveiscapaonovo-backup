import { Compass, Home, Users, MapPin, CalendarDays, CircleHelp } from "lucide-react";
import {
  ArticleShell,
  articleMetadata,
  BulletList,
  DirectAnswer,
  linkClass,
  Section,
} from "@/components/blog/ArticleShell";

const PATH = "/core-capao-da-canoa";
const TITLE = "CORE em Capão da Canoa: 289 lotes, lagos e área de convivência no litoral norte gaúcho";
const SUBTITLE = "Dois núcleos separados: um privativo, para morar, e outro de convivência, com esporte, bem-estar e lazer.";
const DESCRIPTION =
  "Conheça o CORE, empreendimento horizontal em Capão da Canoa com 289 lotes, núcleo privativo e área de convivência. Entre na lista de interesse.";
const PUBLISHED = "2026-12-18";
const JC_URL =
  "https://www.jornaldocomercio.com/especiais/anuario-de-investimentos/2026/12/1274442-condominio-de-rs-165-milhoes-e-lancado-em-capao-da-canoa.html";
const COVER = {
  src: "/images/core/core-vista-aerea-do-conjunto.jpg",
  alt: "CORE, empreendimento horizontal em Capão da Canoa: vista aérea do conjunto (imagem meramente ilustrativa)",
  width: 800,
  height: 450,
};

const FAQ = [
  {
    q: "Quantos lotes tem o CORE?",
    a: "O CORE tem 289 lotes desenhados para uma experiência de morar mais reservada, com área mínima de 300 m² cada.",
  },
  {
    q: "Quanto custam os lotes?",
    a: "A Imóveis Capão Novo não divulga valores neste site. Condições comerciais só serão apresentadas depois do registro de incorporação, conforme as regras do empreendimento.",
  },
  {
    q: "Quantos lotes têm frente para o lago?",
    a: "O material de lançamento prevê 175 dos 289 lotes com frente para o lago, o que representa cerca de 60% do total.",
  },
  { q: "Quando começam as obras?", a: "Não há data de início de obras divulgada até o momento." },
  {
    q: "Este site é oficial do empreendimento?",
    a: "Não. A Imóveis Capão Novo é um canal de vendas independente, não oficial das incorporadoras.",
  },
];

export const metadata = articleMetadata({
  path: PATH,
  metaTitle: "CORE em Capão da Canoa: 289 lotes, lagos e convivência | Imóveis Capão Novo",
  title: TITLE,
  description: DESCRIPTION,
  published: PUBLISHED,
  cover: COVER,
});

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <ArticleShell
        path={PATH}
        title={TITLE}
        description={DESCRIPTION}
        published={PUBLISHED}
        subtitle={SUBTITLE}
        seal="Lançamentos · Condomínios"
        cover={COVER}
        coverNote="Imagens meramente ilustrativas"
        heading={
          <>
            CORE em Capão da Canoa: <span className="italic">289 lotes, lagos</span> e área de convivência no litoral
            norte gaúcho
          </>
        }
        cta={{
          title: "Quer receber novidades do lançamento?",
          text: "Entre na lista de interesse: fale com a gente pelo WhatsApp.",
          whatsappText: "Olá! Quero entrar na lista de interesse do CORE, em Capão da Canoa, e receber novidades do lançamento.",
        }}
      >
        <DirectAnswer>
          O CORE é um novo empreendimento horizontal em Capão da Canoa, no litoral norte gaúcho. O projeto se organiza
          em dois núcleos: um privativo, para moradia, e outro de convivência, com áreas de esporte, bem-estar, lazer e
          encontro, separado fisicamente do núcleo residencial.
        </DirectAnswer>

        <Section number="1" icon={<Compass size={20} className="text-secondary" />} title="O que é o CORE">
          <p>
            Segundo o{" "}
            <a href={JC_URL} target="_blank" rel="noopener" className={linkClass}>Jornal do Comércio</a>, o
            empreendimento tem 289 lotes em 19 hectares, com investimento projetado de R$ 165 milhões. A incorporação é
            da Nazale Condomínios, a conceituação e o desenvolvimento urbanístico são da Wagnerpar Urbanismo, e a gestão
            comercial é da Force for Sales.
          </p>
          <p>
            Os lotes têm no mínimo 300 m², a partir de 12 metros de frente por 25 de profundidade, segundo a matéria. O
            material de lançamento prevê 175 lotes com frente para o lago, cerca de 60% do total, e 2,12 ha de espelhos
            d&apos;água no projeto. A infraestrutura inclui fiação subterrânea.
          </p>
          <p>
            A proposta, nas palavras do material: &ldquo;A privacidade para viver. A liberdade para conviver.&rdquo;
          </p>
        </Section>

        <Section number="2" icon={<Home size={20} className="text-secondary" />} title="Núcleo privativo">
          <p>
            O núcleo privativo reúne os lotes residenciais, desenhados em relação à água e à paisagem. A implantação
            mostra as quadras, os lotes e os espelhos d&apos;água entre eles. A ideia, segundo o Jornal do Comércio, é
            preservar o silêncio e a privacidade da área residencial, com acessos separados para a vida privada e para
            os espaços de lazer.
          </p>
        </Section>

        <Section number="3" icon={<Users size={20} className="text-secondary" />} title="Núcleo de convivência">
          <p>
            Segundo o Jornal do Comércio, o núcleo de convivência ocupa 25 mil m², dos quais 5,3 mil m² são estruturas
            fechadas e cobertas, com proteção contra o frio e a chuva. O complexo multiesportivo tem 2,7 mil m², e a
            praia artificial, 1,6 mil m². O material de lançamento reúne quatro frentes de uso:
          </p>
          <BulletList
            items={[
              <><strong>CORE Social:</strong> gourmets, salão de festas, charutaria, sala de poker, terraço, quiosques externos, sala de jogos, brinquedoteca e playground.</>,
              <><strong>CORE Beach:</strong> praia artificial de água cristalina e beach bar.</>,
              <><strong>CORE Sports:</strong> complexo multiesportivo coberto, com tênis com piso de saibro, padel, beach tennis, academia, futevôlei, futebol 7, futebol infantil e cancha de bocha.</>,
              <><strong>CORE Wellness:</strong> piscina térmica com raia, pilates, saunas seca e úmida e massagem.</>,
            ]}
          />
          <p>
            A matéria também cita um espaço de conveniências de 300 m², que receberá a primeira unidade Asun Express do
            Rio Grande do Sul, com sistema de autoatendimento.
          </p>
        </Section>

        <Section number="4" icon={<MapPin size={20} className="text-secondary" />} title="Localização">
          <p>
            O material de lançamento cita o Pórtico CORE, a Avenida Honório Germano, o mar e a Estrada do Mar como
            referências do entorno, em uma região onde morar em condomínio já é uma escolha consolidada, com comércio,
            serviços e acessos à volta. Segundo o Jornal do Comércio, o projeto fica na Zona Norte de Capão da Canoa,
            entre a Estrada do Mar e a faixa de praia, e será beneficiado pela duplicação da Avenida Honório Germano,
            obra da prefeitura em parceria com o governo do estado.
          </p>
          <p>
            Para confirmar distâncias e tempos de deslocamento, consulte o plantão, que, segundo a matéria, fica na
            Avenida Beira-Mar, no terreno do antigo Hotel Bassani. Agende já a sua visita pelo telefone{" "}
            <a href="tel:+5551992340058" className={linkClass}>(51) 99234-0058</a>.
          </p>
        </Section>

        <Section number="5" icon={<CalendarDays size={20} className="text-secondary" />} title="Lançamento e próximos passos">
          <BulletList
            items={[
              "O lançamento foi em 17 de dezembro de 2026.",
              "O empreendimento só será comercializado após o registro de incorporação no Ofício de Registro de Imóveis de Capão da Canoa, RS.",
              "A matéria não informa data de início das obras.",
              "Quem quiser acompanhar o empreendimento pode entrar na lista de interesse pelo WhatsApp da Imóveis Capão Novo, no botão ao final desta página.",
            ]}
          />
        </Section>

        <Section number="6" icon={<CircleHelp size={20} className="text-secondary" />} title="Perguntas frequentes">
          <dl className="space-y-6">
            {FAQ.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-semibold text-primary">{q}</dt>
                <dd className="mt-1">{a}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <p className="text-sm italic leading-relaxed text-primary/60">
          Canal de vendas independente, não oficial das incorporadoras. Imóveis Capão Novo · Lenine Kerber ·
          CRECI-RS 85.784F. Imagens meramente ilustrativas. Possíveis alterações de projeto serão executadas conforme o
          memorial descritivo. O empreendimento só será comercializado após o registro de incorporação.
        </p>
        <p className="mt-4 text-sm text-primary/60">
          Fonte:{" "}
          <a href={JC_URL} target="_blank" rel="noopener" className={linkClass}>
            Condomínio de R$ 165 milhões é lançado em Capão da Canoa, Jornal do Comércio
          </a>
          .
        </p>
      </ArticleShell>
    </>
  );
}
