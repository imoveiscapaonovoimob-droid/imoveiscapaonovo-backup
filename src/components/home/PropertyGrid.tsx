import React from "react";
import Link from "next/link";
import { PropertyCard } from "./PropertyCard";
import { getLatestProperties } from "@/lib/actions/property.actions";

export const PropertyGrid = async () => {
  const { properties } = await getLatestProperties(12);
  if (properties.length === 0) return null;

  return (
    <section className="bg-nevoa py-[clamp(56px,7vw,96px)]">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(30px,3.6vw,46px)] leading-[1.1]">Novos agenciamentos</h2>
          <Link href="/imoveis-capao-novo" className="link-sublinhado">Ver todos os imóveis</Link>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {properties.map((p: any) => (
            <PropertyCard
              key={p._id}
              id={p._id}
              slug={p.slug}
              title={p.title}
              location={p.location}
              price={p.price}
              beds={p.features?.bedrooms || 0}
              image={p.images?.find((img: any) => img.isMain)?.url || p.images?.[0]?.url || "/images/prop1.jpg"}
              tags={[p.category].filter(Boolean)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
