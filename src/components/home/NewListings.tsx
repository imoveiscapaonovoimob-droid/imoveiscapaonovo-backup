import React from "react";
import Link from "next/link";
import { PropertyCard } from "./PropertyCard";
import type { CardData } from "@/lib/home-data";

export const NewListings = ({ items }: { items: CardData[] }) => {
  if (items.length === 0) return null;

  return (
    <section className="py-[clamp(64px,9vw,128px)]">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(34px,4.4vw,58px)] leading-[1.08]">Novos agenciamentos</h2>
          <Link href="/imoveis-capao-novo" className="link-sublinhado">Ver todos os imóveis</Link>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ category, distance, ...item }, i) => (
            <PropertyCard
              key={item.id}
              {...item}
              tags={[category]}
              big={i === 0}
              className={i === 0 ? "sm:col-span-2 lg:row-span-2" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
