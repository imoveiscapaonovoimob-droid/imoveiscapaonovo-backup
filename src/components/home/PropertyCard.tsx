"use client";

import React from "react";
import Link from "next/link";
import CloudinaryImage from "@/components/ui/CloudinaryImage";
import { PROPERTY_CATEGORIES } from "@/constants/property-options";
import { cn } from "@/lib/utils";

interface PropertyProps {
  id?: string;
  slug?: string;
  title: string;
  location: string;
  price: string | number;
  beds: string | number;
  image: string;
  tags?: string[];
  isFeatured?: boolean;
  /** Selo de distância até o mar */
  distance?: string;
  /** Destaque: ocupa mais espaço na grade */
  big?: boolean;
  className?: string;
}

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export const PropertyCard = ({
  id, slug, title, location, price, beds, image = "/images/prop1.jpg", tags, distance, big, className,
}: PropertyProps) => {
  const category = PROPERTY_CATEGORIES.find((c) => c.value === tags?.[0])?.label;
  const bedsLabel = typeof beds === "number" ? (beds > 0 ? `${beds} dorm.` : category) : beds;
  const facts = [bedsLabel, location].filter(Boolean).join(" · ");

  return (
    <Link
      href={`/imoveis/${slug || id}`}
      className={cn("group flex flex-col transition-transform duration-150 ease-out active:scale-[0.985] move-safe", className)}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[14px] bg-linha aspect-[4/3]",
          big && "lg:aspect-auto lg:flex-1 lg:min-h-[320px]",
        )}
      >
        <CloudinaryImage
          src={image}
          size={big ? "full" : "list"}
          alt={title}
          fill
          sizes={big ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"}
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.035] move-safe"
        />
        {distance && (
          <span className="absolute left-3 bottom-3 rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-primary">
            {distance}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3">
        <span
          className={cn(
            "tabular-nums tracking-tight whitespace-nowrap text-primary",
            big ? "font-serif text-[clamp(28px,3vw,40px)]" : "text-[22px] font-semibold",
          )}
        >
          {typeof price === "number" ? currency.format(price) : price}
        </span>
        <span className="text-sm text-texto first-letter:uppercase">{facts}</span>
      </div>

      <h3 className={cn("mt-1 line-clamp-2 font-sans font-normal tracking-normal leading-snug text-texto transition-colors group-hover:text-primary", big ? "text-lg" : "text-base")}>
        {title}
      </h3>
    </Link>
  );
};
