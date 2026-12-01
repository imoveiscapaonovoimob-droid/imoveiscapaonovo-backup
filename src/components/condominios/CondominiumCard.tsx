"use client";

import React from "react";
import CloudinaryImage from "@/components/ui/CloudinaryImage";
import Link from "next/link";

interface CondominiumCardProps {
  slug: string;
  name: string;
  location: string;
  image: string;
  disposition?: string;
}

export const CondominiumCard = ({ slug, name, location, image = "/images/prop1.jpg", disposition }: CondominiumCardProps) => {
  return (
    <Link
      href={`/condominios/${slug}`}
      className="group flex flex-col transition-transform duration-150 ease-out active:scale-[0.985] move-safe"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-linha">
        <CloudinaryImage
          src={image}
          size="list"
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.035] move-safe"
        />
        {disposition && (
          <span className="absolute left-3 bottom-3 rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-primary first-letter:uppercase">
            {disposition}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-2xl leading-tight">{name}</h3>
      <p className="mt-1 text-sm text-texto">{location}</p>
    </Link>
  );
};
