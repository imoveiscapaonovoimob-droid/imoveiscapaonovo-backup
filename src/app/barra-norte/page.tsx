import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/home/Footer";
import { BARRA_NORTE, BARRA_NORTE_IMAGE } from "@/lib/barra-norte";
import { WHATSAPP_URL } from "@/lib/constants";

const URL = "https://www.imoveiscapaonovo.com.br/barra-norte";
const TITLE = "Barra Norte Capão da Canoa: lançamento com a Imóveis Capão Novo";
const DESCRIPTION =
  "Barra Norte, bairro planejado da DeMello em Capão da Canoa. Oceano Barra Norte lançado com 422 lotes a partir de R$ 394.990. Reservas abertas.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Imóveis Capão Novo",
    images: [{ url: `https://www.imoveiscapaonovo.com.br${BARRA_NORTE_IMAGE.desktop}`, width: 2720, height: 680, alt: BARRA_NORTE_IMAGE.alt }],
  },
};

const HIGHLIGHTS = ["422 lotes no Oceano", "A partir de R$ 394.990", "Pagamento em 72 meses direto com a DeMello"];

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      <div className="wrap pt-[100px]">
        <picture>
          <source media="(max-width: 767px)" srcSet={BARRA_NORTE_IMAGE.mobile} width={1080} height={1080} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BARRA_NORTE_IMAGE.desktop}
            alt={BARRA_NORTE_IMAGE.alt}
            width={2720}
            height={680}
            fetchPriority="high"
            className="h-auto w-full rounded-2xl"
          />
        </picture>
      </div>

      <section className="wrap py-[clamp(48px,7vw,96px)]">
        <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-secondary">
          Lançamento · Reservas abertas
        </p>
        <h1 className="mb-6 max-w-[22ch] text-[clamp(34px,4.8vw,62px)] leading-[1.08]">
          Barra Norte, o novo bairro planejado de Capão da Canoa
        </h1>
        <p className="max-w-[68ch] text-[17px] leading-[1.75]">
          O Barra Norte é o bairro planejado da DeMello Incorporações na entrada norte de Capão da Canoa, a cerca de 900
          metros da praia. O primeiro condomínio, o Oceano Barra Norte, tem 422 lotes a partir de 300 m², com orla
          esportiva interna e valores a partir de R$ 394.990. A Imóveis Capão Novo integra a equipe de imobiliárias
          credenciadas para a venda do Barra Norte e fica a poucos minutos do bairro.
        </p>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <li key={item} className="rounded-2xl bg-nevoa p-6 font-serif text-2xl leading-snug">{item}</li>
          ))}
        </ul>

        <p className="mt-10 max-w-[68ch] rounded-lg border-2 border-primary p-5 font-semibold">
          O Oceano Barra Norte foi lançado em dezembro de 2026 e as reservas dos primeiros lotes estão abertas.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={BARRA_NORTE.home} className="btn btn-solid py-3">Conhecer o Barra Norte e reservar o seu lote</a>
          <a
            href={`${WHATSAPP_URL}?text=${encodeURIComponent("Olá! Quero saber mais sobre o Barra Norte.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line"
          >
            Falar no WhatsApp
          </a>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
          <li><a href={BARRA_NORTE.oceano} className="link-sublinhado">Lotes e preços do Oceano</a></li>
          <li><Link href="/blog/barra-norte-capao-da-canoa" className="link-sublinhado">Leia nossa análise do Barra Norte</Link></li>
          <li>Na mídia: <Link href="/blog/exame-demello-barra-norte" className="link-sublinhado">Exame, 11/12/2026</Link></li>
          <li><Link href="/blog/investir-lote-barra-norte" className="link-sublinhado">Vale a pena investir em lote no Barra Norte?</Link></li>
          <li><Link href="/blog/condominio-dentro-de-bairro-planejado-capao-da-canoa" className="link-sublinhado">Condomínio dentro de um bairro planejado</Link></li>
        </ul>

        <p className="mt-10 text-sm text-texto">Imagens ilustrativas.</p>
      </section>

      <Footer />
    </main>
  );
}
