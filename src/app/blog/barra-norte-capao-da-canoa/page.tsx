import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/home/Footer";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { ArrowLeft, AlertTriangle, Building2, Map, Waves, Scale, FileCheck, Info } from "lucide-react";
import { BARRA_NORTE, BARRA_NORTE_IMAGE } from "@/lib/barra-norte";
import { WHATSAPP_URL } from "@/lib/constants";

const BASE = "https://imoveiscapaonovo.com.br";
const URL = `${BASE}/blog/barra-norte-capao-da-canoa`;
const COVER = `https://www.imoveiscapaonovo.com.br${BARRA_NORTE_IMAGE.desktop}`;
const TITLE = "Barra Norte em Capão da Canoa: o novo bairro planejado visto por um corretor";
const SUBTITLE =
  "O primeiro bairro planejado de Capão da Canoa, analisado por quem vende imóveis no litoral norte todos os dias.";
const DESCRIPTION =
  "O que é o Barra Norte, onde fica, quanto custam os lotes do Oceano e como ele se compara a comprar terreno em Capão Novo. Análise de um corretor do litoral norte.";
const PUBLISHED = "2026-12-03";

export const metadata: Metadata = {
  title: "Barra Norte Capão da Canoa: o novo bairro planejado visto por um corretor | Imóveis Capão Novo",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    locale: "pt_BR",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Imóveis Capão Novo",
    publishedTime: PUBLISHED,
    images: [{ url: COVER, width: 2000, height: 500, alt: BARRA_NORTE_IMAGE.alt }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [COVER] },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: COVER,
    author: { "@type": "Person", name: "Lenine Kerber" },
    publisher: {
      "@type": "Organization",
      name: "Imóveis Capão Novo",
      logo: { "@type": "ImageObject", url: `${BASE}/icon.png` },
    },
    datePublished: PUBLISHED,
    mainEntityOfPage: URL,
    url: URL,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: BASE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
      { "@type": "ListItem", position: 3, name: TITLE, item: URL },
    ],
  },
];

const linkClass = "text-secondary underline underline-offset-4 decoration-secondary/50 hover:decoration-secondary";

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />

      {/* Capa: os recortes escolhidos não trazem o texto da arte atrás do título */}
      <section className="pt-32 pb-0 relative overflow-hidden">
        <picture>
          <source media="(min-width: 768px)" srcSet={BARRA_NORTE_IMAGE.mobile} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BARRA_NORTE_IMAGE.desktop}
            alt={BARRA_NORTE_IMAGE.alt}
            className="absolute inset-x-0 top-0 h-full w-full object-cover object-right md:h-[240%] md:object-top"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/70 to-white" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 py-20 sm:py-32">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-[10px] font-sans font-bold uppercase tracking-[0.3em] transition-colors duration-300 mb-10"
          >
            <ArrowLeft size={12} />
            Inteligência Imobiliária
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <Building2 size={14} className="text-latao-claro" />
            <span className="text-latao-claro text-[10px] font-sans font-black tracking-[0.4em] uppercase">
              Lançamentos · Análise
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white leading-tight tracking-tighter mb-8">
            Barra Norte em <span className="italic">Capão da Canoa</span>: o novo bairro planejado visto por um corretor
          </h1>
          <p className="text-white/85 text-lg sm:text-xl font-serif italic leading-relaxed max-w-2xl">{SUBTITLE}</p>
          <p className="mt-6 text-xs text-white/60">Imagem ilustrativa</p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-6 lg:px-10 py-16 sm:py-24">
        {/* Resposta direta */}
        <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-6 sm:p-8 mb-6">
          <p className="text-[9px] font-sans font-black tracking-[0.3em] uppercase text-secondary mb-3">Resposta direta</p>
          <p className="text-primary text-base sm:text-lg font-sans leading-relaxed">
            O Barra Norte é um bairro planejado da DeMello Incorporações na entrada norte de Capão da Canoa, entre a
            Estrada do Mar e a Avenida Paraguassu, a cerca de 900 metros da praia. O primeiro produto é o Oceano Barra
            Norte, um condomínio fechado com 422 lotes a partir de 300 m², com valores iniciais de R$ 394.990 (lote
            seco) e R$ 529.990 (lote molhado) e parcelamento direto com a incorporadora. Para quem quer construir em
            condomínio com lazer pronto e pagar em parcelas, é uma das opções mais relevantes do litoral norte em 2026.
          </p>
        </div>

        {/* Destaque: pré-lançamento */}
        <div className="flex gap-4 rounded-lg border-2 border-primary bg-nevoa p-6 sm:p-8 mb-16">
          <Info size={22} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-primary text-base font-sans leading-relaxed">
            <strong>Importante: o Barra Norte está em pré-lançamento.</strong> As vendas ainda não estão liberadas. A
            comercialização só pode começar depois que o empreendimento tiver o seu registro no Cartório de Registro de
            Imóveis, como determina a lei, e a DeMello ainda não anunciou essa data. O que existe hoje é a lista VIP: um
            cadastro gratuito e sem compromisso para receber as informações oficiais em primeira mão e ser avisado assim
            que as vendas forem abertas. Os valores citados neste texto são os valores &ldquo;a partir de&rdquo;
            divulgados pela DeMello e podem mudar até o lançamento.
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
              repassar essa evolução para quem está na lista VIP. Para quem mora longe, ter alguém de confiança perto do
              empreendimento faz diferença.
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
          <p>Os valores iniciais divulgados pela DeMello são:</p>
          <Table
            head={["Tipo de lote", "A partir de"]}
            rows={[
              ["Lote seco", "R$ 394.990"],
              ["Lote molhado (de frente para a água)", "R$ 529.990"],
            ]}
          />
          <p>
            A condição informada é de 15% de entrada em 2 vezes, 60% em 70 parcelas mensais e 25% em 6 reforços. A tabela
            completa, com cada lote, ainda não foi liberada. Plantas, fotos e a condição atualizada ficam na página dos{" "}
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
              ["Pagamento", "à vista ou negociado com o proprietário", "parcelado direto com a incorporadora, em até 70 meses"],
              ["Quando dá para construir", "já, em área consolidada", "após a entrega da infraestrutura do condomínio"],
              ["Segurança e lazer", "os da rua e do bairro", "condomínio fechado com orla esportiva"],
              ["Perfil", "quem quer pagar menos e construir logo", "quem quer condomínio, lazer e pagar ao longo da obra"],
            ]}
          />
          <p>
            Não existe opção melhor para todo mundo. O terreno em Capão Novo costuma fazer sentido para quem tem o valor
            disponível e quer construir no próximo verão. O Barra Norte faz mais sentido para quem prefere condomínio
            fechado e precisa diluir o pagamento. Se você está nesse segundo perfil, vale se cadastrar desde já na lista
            VIP para receber a tabela e ser avisado assim que as vendas forem liberadas. Veja os{" "}
            <Link href="/terrenos-capao-novo" className={linkClass}>terrenos à venda em Capão Novo</Link> para comparar.
          </p>
        </Section>

        <Section number="5" icon={<FileCheck size={20} className="text-secondary" />} title="Como funciona a compra nesta fase">
          <p>
            O cronograma divulgado pela DeMello tem três etapas: divulgação e cadastro, lançamento oficial e abertura do
            ponto de vendas, ainda sem data anunciada. Hoje estamos na primeira etapa, e por isso ainda não há venda nem
            reserva de lotes. Quem se cadastra agora na lista VIP recebe as informações oficiais em primeira mão e é
            avisado assim que o empreendimento estiver registrado e as vendas forem abertas.
          </p>
          <p>
            O passo a passo completo, com documentos e as dúvidas mais comuns, está no guia de{" "}
            <a href={BARRA_NORTE.comoComprar} className={linkClass}>como comprar um lote no Barra Norte</a>.
          </p>
        </Section>

        {/* Visão crítica */}
        <div className="my-16 p-6 sm:p-8 border border-outline-variant bg-surface-container-low">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle size={18} className="shrink-0 text-primary/50" />
            <h2 className="font-sans font-bold uppercase tracking-[0.2em] text-primary/70 text-sm">
              Visão Crítica: o que ainda não se sabe
            </h2>
          </div>
          <p className="text-primary/75 font-serif leading-relaxed mb-4">
            Como em todo pré-lançamento, há pontos em aberto que o comprador deve acompanhar:
          </p>
          <ul className="space-y-2 my-4">
            {[
              "As vendas só podem começar depois do registro do empreendimento no Cartório de Registro de Imóveis; até lá, existe apenas o cadastro na lista VIP.",
              "A tabela de vendas lote a lote ainda não foi divulgada; os preços acima são valores de partida.",
              "A data de abertura do ponto de vendas e o prazo de entrega da infraestrutura ainda não foram anunciados.",
              "O valor da taxa de condomínio do Oceano ainda não foi informado.",
              "Bairros planejados levam anos para ficarem completos; o comércio e os prédios vêm por etapas.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 bg-primary/30" />
                <span className="text-primary/70 font-serif">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-primary/75 font-serif leading-relaxed mt-4">
            Nenhum desses pontos é motivo para descartar o projeto, mas todos merecem uma pergunta direta antes de assinar.
          </p>
        </div>

        {/* Conclusão */}
        <div className="my-16">
          <h2 className="text-secondary text-[10px] font-sans font-black tracking-[0.4em] uppercase mb-6">Conclusão</h2>
          <div className="space-y-6 text-primary/75 font-serif text-lg leading-relaxed">
            <p>
              Capão da Canoa cresceu 51% entre 2010 e 2022 e está deixando de ser só cidade de veraneio, como mostramos em{" "}
              <Link href="/blog/investir-capao-da-canoa" className={linkClass}>Por que investir em Capão da Canoa agora?</Link>.
              O Barra Norte Capão da Canoa é a primeira resposta planejada a esse crescimento, em vez de prédios soltos.
            </p>
            <p>
              Se você quer receber as novidades do Oceano em primeira mão e ser avisado quando as vendas forem liberadas,
              faça o seu cadastro na <a href={BARRA_NORTE.home} className={linkClass}>lista VIP do Barra Norte</a>. E se
              preferir comparar com imóveis prontos em Capão Novo, fale com a gente no WhatsApp. A conversa é a mesma:
              entender o que você procura e indicar o caminho certo.
            </p>
            <p className="text-base italic">
              Lenine Kerber, corretor de imóveis, CRECI-RS 85.784F. Imóveis Capão Novo.
            </p>
          </div>
        </div>

        <ShareButtons title={TITLE} description={SUBTITLE} url={URL} />

        <div className="border-t border-outline-variant pt-12 mt-4 text-center">
          <p className="text-primary/50 text-[9px] font-sans font-black tracking-[0.4em] uppercase mb-4">Próximo Passo</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-primary mb-4">Quer conversar sobre o Barra Norte?</h2>
          <p className="text-primary/60 font-serif italic mb-8 max-w-md mx-auto">
            Fale com a gente para entender o que você procura e comparar as opções.
          </p>
          <a
            href={`${WHATSAPP_URL}?text=${encodeURIComponent("Olá! Li o artigo sobre o Barra Norte e gostaria de conversar.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid"
          >
            Falar no WhatsApp
          </a>
        </div>
      </article>

      <Footer />
    </main>
  );
}

function Section({ number, icon, title, children }: {
  number: string;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-3 mb-6">
        {icon}
        <span className="text-secondary text-[9px] font-sans font-black tracking-[0.4em] uppercase">{number}</span>
        <div className="w-6 h-[1px] bg-secondary/40" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-serif text-primary leading-tight tracking-tighter mb-6">{title}</h2>
      <div className="space-y-4 text-primary/75 font-serif text-base sm:text-lg leading-relaxed">{children}</div>
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-lg border border-outline-variant">
      <table className="w-full border-collapse text-left font-sans text-[13px] leading-snug sm:text-sm">
        <thead className="bg-primary text-white">
          <tr>
            {head.map((cell, i) => (
              <th key={i} scope="col" className="px-3 py-3 font-semibold sm:px-4">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant">
          {rows.map(([first, ...rest]) => (
            <tr key={first} className="align-top">
              <th scope="row" className="px-3 py-3 font-semibold text-primary sm:px-4">{first}</th>
              {rest.map((cell) => (
                <td key={cell} className="px-3 py-3 text-primary/80 sm:px-4">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
