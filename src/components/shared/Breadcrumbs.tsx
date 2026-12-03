import { breadcrumbJsonLd } from "@/lib/seo";

/** Dados estruturados de trilha (BreadcrumbList) para o Google. Não desenha nada na tela. */
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(items)) }}
    />
  );
}
