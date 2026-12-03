import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/constants";

/** Endereço oficial do site (com www). Canonicals, sitemap e robots partem daqui. */
export const SITE_URL = BUSINESS_INFO.url;

const DEFAULT_IMAGE = {
  url: "/hero.webp",
  width: 1200,
  height: 630,
  alt: "Casa à venda em Capão Novo com pátio e churrasqueira",
};

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/**
 * Metadados de uma página com canonical próprio.
 * Não definir canonical no layout: as páginas filhas herdariam o da home.
 */
export function pageMetadata({
  path,
  title,
  description,
  keywords,
  noindex,
}: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  noindex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    ...(keywords && { keywords }),
    ...(noindex && { robots: { index: false, follow: true } }),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Imóveis Capão Novo",
      url,
      title,
      description,
      images: [DEFAULT_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_IMAGE.url] },
  };
}

const normalize = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Corta no limite sem partir palavra nem terminar em preposição ou pontuação. */
export function truncate(text: string, max: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max + 1);
  return cut
    .slice(0, cut.lastIndexOf(" "))
    .replace(/(\s+(a|à|ao|com|da|de|do|e|em|na|no|para|por|-|–|\|))+$/i, "")
    .replace(/[\s.,;:!\-–|]+$/, "");
}

/** Título de imóvel com até ~60 caracteres, mantendo o preço visível no Google. */
export function propertyTitle(title: string, price: string) {
  const suffix = ` | ${price}`;
  return `${truncate(title, 60 - suffix.length)}${suffix}`;
}

/** Descrição de imóvel sem repetir o bairro e com até 160 caracteres. */
export function propertyDescription({
  title,
  location,
  price,
  bedrooms,
  area,
}: {
  title: string;
  location: string;
  price: string;
  bedrooms?: number;
  area?: number;
}) {
  const name = title.replace(/[\s.!,;:]+$/, "");
  const lead = normalize(name).includes(normalize(location)) ? name : `${name} em ${location}`;
  const facts = [
    price,
    bedrooms ? `${bedrooms} ${bedrooms === 1 ? "dormitório" : "dormitórios"}` : null,
    area ? `${area} m²` : null,
  ]
    .filter(Boolean)
    .join(", ");
  const tail = `. ${facts}. Fale com a Imóveis Capão Novo.`;
  return `${truncate(lead, 160 - tail.length)}${tail}`;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Início", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
