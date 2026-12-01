"use client";

import React, { useState } from "react";
import Link from "next/link";
import CloudinaryImage from "@/components/ui/CloudinaryImage";
import type { TypeData } from "@/lib/home-data";
import { cn } from "@/lib/utils";

export const TypeList = ({ types }: { types: TypeData[] }) => {
  const [active, setActive] = useState(0);
  if (types.length === 0) return null;

  return (
    <section className="bg-primary py-[clamp(64px,9vw,128px)] text-white">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div>
          <h2 className="mb-8 text-[clamp(34px,4.4vw,58px)] leading-[1.08] text-white">O que você procura?</h2>
          <ul className="border-t border-white/20">
            {types.map((type, i) => (
              <li key={type.href} className="border-b border-white/20">
                <Link
                  href={type.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="flex items-baseline justify-between gap-4 py-[18px] transition-colors duration-150 hover:text-latao-claro active:text-latao-claro"
                >
                  <span className="font-serif text-[clamp(26px,3vw,40px)]">{type.label}</span>
                  <span className="shrink-0 text-[15px] tabular-nums opacity-75">{type.count} à venda</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div aria-hidden="true" className="relative hidden aspect-[4/5] overflow-hidden rounded-2xl bg-primary-container lg:block">
          {types.map((type, i) => (
            <CloudinaryImage
              key={type.href}
              src={type.image}
              size="list"
              alt=""
              fill
              sizes="40vw"
              className={cn("object-cover transition-opacity duration-200", i === active ? "opacity-100" : "opacity-0")}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
