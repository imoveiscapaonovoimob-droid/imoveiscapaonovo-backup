"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PropertyCard } from "./PropertyCard";
import type { CardData } from "@/lib/home-data";
import { cn } from "@/lib/utils";

interface Range {
  label: string;
  items: CardData[];
}

const CELL = "flex h-[46px] items-center justify-center rounded-full px-1 text-[13px] font-semibold sm:h-[52px] sm:text-[15px]";

export const SeaFinder = ({ ranges }: { ranges: Range[] }) => {
  const [active, setActive] = useState(0);
  // clique de teclado troca sem animação; ponteiro anima
  const [animate, setAnimate] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  const place = useCallback(() => {
    const button = bar.current?.querySelectorAll("button")[active];
    const top = overlay.current;
    if (!button || !top) return;
    const left = button.offsetLeft - top.offsetLeft;
    const right = top.offsetWidth - left - button.offsetWidth;
    top.style.clipPath = `inset(0 ${right}px 0 ${left}px round 999px)`;
  }, [active]);

  useLayoutEffect(place, [place]);
  useEffect(() => {
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [place]);

  if (ranges.length < 2) return null;
  const columns = { gridTemplateColumns: `repeat(${ranges.length}, minmax(0, 1fr))` };

  return (
    <section className="bg-nevoa py-[clamp(64px,9vw,128px)]">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[14ch] text-[clamp(34px,4.4vw,58px)] leading-[1.08]">Quão perto do mar você quer ficar?</h2>
          <p className="max-w-[42ch] text-texto">Escolha a distância e veja o que está à venda nela.</p>
        </div>

        <div ref={bar} className="relative grid rounded-full bg-white p-[5px]" style={columns}>
          {ranges.map((range, i) => (
            <button
              key={range.label}
              type="button"
              aria-pressed={i === active}
              className={CELL}
              onClick={(e) => {
                setAnimate(e.detail > 0);
                setActive(i);
              }}
            >
              {range.label}
            </button>
          ))}
          <div
            ref={overlay}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-[5px] grid bg-primary text-white move-safe",
              animate && "transition-[clip-path] duration-[250ms] ease-in-out",
            )}
            style={{ ...columns, clipPath: "inset(0 100% 0 0)" }}
          >
            {ranges.map((range) => (
              <span key={range.label} className={CELL}>{range.label}</span>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="faixa-mar mx-3 mt-2.5 mb-9 h-1.5 rounded-full sm:mx-7" />

        <div aria-live="polite" className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {ranges[active].items.map(({ category, ...item }, i) => (
            <div key={item.id} className={animate ? "animate-rise-quick" : undefined} style={{ animationDelay: `${i * 40}ms` }}>
              <PropertyCard {...item} tags={[category]} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
