import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, AlertTriangle, Building2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/home/Footer";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { BARRA_NORTE_IMAGE } from "@/lib/barra-norte";
import { WHATSAPP_URL } from "@/lib/constants";

const BASE = "https://www.imoveiscapaonovo.com.br";
const COVER = `${BASE}${BARRA_NORTE_IMAGE.desktop}`;

export const linkClass = "text-secondary underline underline-offset-4 decoration-secondary/50 hover:decoration-secondary";

interface ArticleMeta {
  path: string;
  /** Título do <title>; o H1 vai no Open Graph */
  metaTitle: string;
  title: string;
  description: string;
  published: string;
}

type ShellMeta = Omit<ArticleMeta, "metaTitle"> & {
  /** Notícia sobre algo publicado por terceiros: usa NewsArticle e cita a fonte */
  newsCitation?: string;
  /** Texto alternativo da capa e da imagem de compartilhamento (padrão: o do Barra Norte) */
  imageAlt?: string;
  /** Capa própria (padrão: banner do Barra Norte). src é um caminho local, ex. /images/core/capa.jpg */
  cover?: { src: string; alt: string; width: number; height: number };
  /** Legenda sob o subtítulo (padrão: "Imagem ilustrativa") */
  coverNote?: string;
};

export function articleMetadata({
  path, metaTitle, title, description, published, imageAlt = BARRA_NORTE_IMAGE.alt, cover,
}: ArticleMeta & { imageAlt?: string; cover?: ShellMeta["cover"] }): Metadata {
  const ogImage = cover
    ? { url: `${BASE}${cover.src}`, width: cover.width, height: cover.height, alt: cover.alt }
    : { url: COVER, width: 2720, height: 680, alt: imageAlt };
  const url = `${BASE}${path}`;
  return {
    title: metaTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url,
      title,
      description,
      siteName: "Imóveis Capão Novo",
      publishedTime: published,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}

function articleJsonLd({ path, title, description, published, modified, newsCitation, cover }: ShellMeta & { modified?: string }) {
  const url = `${BASE}${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": newsCitation ? "NewsArticle" : "Article",
      headline: title,
      description,
      image: cover ? `${BASE}${cover.src}` : COVER,
      author: { "@type": "Person", name: "Lenine Kerber" },
      publisher: {
        "@type": "Organization",
        name: "Imóveis Capão Novo",
        logo: { "@type": "ImageObject", url: `${BASE}/icon.png` },
      },
      datePublished: published,
      ...(modified && { dateModified: modified }),
      ...(newsCitation && { citation: newsCitation }),
      mainEntityOfPage: url,
      url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: BASE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ],
    },
  ];
}

interface ArticleShellProps extends ShellMeta {
  modified?: string;
  /** H1 com destaque em itálico */
  heading: React.ReactNode;
  subtitle: string;
  seal: string;
  cta: { title: string; text: string; whatsappText: string };
  children: React.ReactNode;
}

export function ArticleShell({ heading, subtitle, seal, cta, modified, children, imageAlt = BARRA_NORTE_IMAGE.alt, ...meta }: ArticleShellProps) {
  const url = `${BASE}${meta.path}`;
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ ...meta, modified })) }}
      />
      <Header />

      {/* Capa: os recortes escolhidos não trazem o texto da arte atrás do título */}
      <section className="pt-32 pb-0 relative overflow-hidden">
        {meta.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={meta.cover.src} alt={meta.cover.alt} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <picture>
            <source media="(min-width: 768px)" srcSet={BARRA_NORTE_IMAGE.mobile} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BARRA_NORTE_IMAGE.desktop}
              alt={imageAlt}
              className="absolute inset-x-0 top-0 h-full w-full object-cover object-right md:h-[240%] md:object-top"
            />
          </picture>
        )}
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
            <span className="text-latao-claro text-[10px] font-sans font-black tracking-[0.4em] uppercase">{seal}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white leading-tight tracking-tighter mb-8">
            {heading}
          </h1>
          <p className="text-white/85 text-lg sm:text-xl font-serif italic leading-relaxed max-w-2xl">{subtitle}</p>
          <p className="mt-6 text-xs text-white/60">{meta.coverNote ?? "Imagem ilustrativa"}</p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-6 lg:px-10 py-16 sm:py-24">
        {children}

        <ShareButtons title={meta.title} description={subtitle} url={url} />

        <div className="border-t border-outline-variant pt-12 mt-4 text-center">
          <p className="text-primary/50 text-[9px] font-sans font-black tracking-[0.4em] uppercase mb-4">Próximo Passo</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-primary mb-4">{cta.title}</h2>
          <p className="text-primary/60 font-serif italic mb-8 max-w-md mx-auto">{cta.text}</p>
          <a
            href={`${WHATSAPP_URL}?text=${encodeURIComponent(cta.whatsappText)}`}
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

export function DirectAnswer({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-6 sm:p-8 mb-16">
      <p className="text-[9px] font-sans font-black tracking-[0.3em] uppercase text-secondary mb-3">Resposta direta</p>
      <p className="text-primary text-base sm:text-lg font-sans leading-relaxed">{children}</p>
    </div>
  );
}

export function Section({ number, icon, title, children }: {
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

export function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2 my-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 bg-primary/30" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CriticalView({ title = "Visão Crítica", intro, items, outro }: {
  title?: string;
  intro?: string;
  items: React.ReactNode[];
  outro?: string;
}) {
  return (
    <div className="my-16 p-6 sm:p-8 border border-outline-variant bg-surface-container-low">
      <div className="flex items-center gap-3 mb-6">
        <AlertTriangle size={18} className="shrink-0 text-primary/50" />
        <h2 className="font-sans font-bold uppercase tracking-[0.2em] text-primary/70 text-sm">{title}</h2>
      </div>
      {intro && <p className="text-primary/75 font-serif leading-relaxed mb-4">{intro}</p>}
      <div className="text-primary/70 font-serif">
        <BulletList items={items} />
      </div>
      {outro && <p className="text-primary/75 font-serif leading-relaxed mt-4">{outro}</p>}
    </div>
  );
}

export function Conclusion({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-16">
      <h2 className="text-secondary text-[10px] font-sans font-black tracking-[0.4em] uppercase mb-6">Conclusão</h2>
      <div className="space-y-6 text-primary/75 font-serif text-lg leading-relaxed">{children}</div>
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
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
