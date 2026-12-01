import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SearchBar } from "./SearchBar";
import { WHATSAPP_MESSAGES } from "@/lib/constants";

export const Hero = ({ total }: { total: number }) => {
  return (
    <>
      <section className="relative bg-ceu pt-[76px]">
        <div className="wrap relative z-10 grid items-end gap-4 pt-[clamp(28px,5vw,60px)] md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-8">
          <h1 className="animate-rise text-[clamp(44px,5.5vw,76px)] font-normal leading-none">
            Imóveis à Venda <em className="block">em Capão Novo RS</em>
          </h1>
          <div className="animate-rise" style={{ animationDelay: "110ms" }}>
            <p className="mb-5 max-w-[38ch] text-base md:text-lg">
              Casas, apartamentos e terrenos selecionados em Capão Novo para morar, investir ou veranear no litoral.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/imoveis-capao-novo" className="btn btn-solid">
                {total > 0 ? `Ver os ${total} imóveis` : "Ver imóveis disponíveis"}
              </Link>
              <a href={WHATSAPP_MESSAGES.geral} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                Falar com o corretor
              </a>
            </div>
          </div>
        </div>

        <div className="relative -mt-2 h-[clamp(340px,62vh,700px)] overflow-hidden">
          <Image
            src="/hero.webp"
            alt="Vista aérea de Capão Novo: casas, lagoas e o mar ao fundo"
            fill
            priority
            sizes="100vw"
            className="foto-ceu animate-settle object-cover object-top"
          />
        </div>
      </section>

      <div className="wrap relative z-20 -mt-11">
        <SearchBar />
      </div>
    </>
  );
};
