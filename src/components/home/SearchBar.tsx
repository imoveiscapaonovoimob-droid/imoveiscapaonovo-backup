"use client";

import React, { useState, useEffect, Suspense } from "react";
import { Search, ChevronDown } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

import { PROPERTY_CATEGORIES, PROPERTY_LOCATIONS } from "@/constants/property-options";

const PANEL = "rounded-[20px] bg-white p-3 shadow-[0_18px_50px_-20px_rgba(8,32,47,0.35)]";

function Field({ label, value, onChange, children }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="relative flex min-w-0 flex-col rounded-xl border-t border-linha px-4 py-2 first-of-type:border-t-0 focus-within:bg-nevoa md:border-t-0 md:border-l md:first-of-type:border-l-0">
      <span className="text-[13px] text-texto">{label}</span>
      <select
        className="w-full appearance-none truncate bg-transparent py-0.5 pr-6 text-base font-semibold text-primary outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {children}
      </select>
      <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-4 bottom-3 text-texto" />
    </label>
  );
}

const SearchBarContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState({
    type: "all",
    priceRange: "all",
    location: "all",
  });

  useEffect(() => {
    if (searchParams) {
      const tipo = searchParams.get("tipo") || "all";
      const min = searchParams.get("min");
      const max = searchParams.get("max");
      const local = searchParams.get("local") || "all";

      const priceRange = min && max ? `${min}-${max}` : "all";

      setFilters({ type: tipo, priceRange, location: local });
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (filters.type !== "all") params.set("tipo", filters.type);

    if (filters.priceRange !== "all") {
      const [min, max] = filters.priceRange.split("-");
      if (min) params.set("min", min);
      if (max) params.set("max", max);
    }

    if (filters.location !== "all") params.set("local", filters.location);

    router.push(`/imoveis?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className={`${PANEL} grid gap-1 md:grid-cols-[repeat(3,minmax(0,1fr))_auto]`}>
      <h2 className="sr-only">Encontre seu imóvel ideal em Capão Novo</h2>
      <Field label="Tipo" value={filters.type} onChange={(type) => setFilters({ ...filters, type })}>
        <option value="all">Todos os tipos</option>
        {PROPERTY_CATEGORIES.map((c) => (
          <option key={c.value} value={c.value}>{c.label}</option>
        ))}
      </Field>

      <Field label="Faixa de valor" value={filters.priceRange} onChange={(priceRange) => setFilters({ ...filters, priceRange })}>
        <option value="all">Qualquer valor</option>
        <option value="0-400000">Até R$ 400 mil</option>
        <option value="400000-800000">R$ 400 a 800 mil</option>
        <option value="800000-1500000">R$ 800 mil a 1,5 milhão</option>
        <option value="1500000-999999999">Acima de R$ 1,5 milhão</option>
      </Field>

      <Field label="Localização" value={filters.location} onChange={(location) => setFilters({ ...filters, location })}>
        <option value="all">Toda a região</option>
        {PROPERTY_LOCATIONS.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </Field>

      <button type="submit" className="btn btn-gold mt-2 !min-h-[56px] !rounded-xl !px-9 md:mt-0 md:ml-2">
        <Search size={17} aria-hidden="true" />
        Buscar
      </button>
    </form>
  );
};

export const SearchBar = () => {
  return (
    <Suspense fallback={<div className={`${PANEL} h-[84px]`} />}>
      <SearchBarContent />
    </Suspense>
  );
};
