import React from "react";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { NewListings } from "@/components/home/NewListings";
import { BarraNorteBanner } from "@/components/home/BarraNorteBanner";
import { SeaFinder } from "@/components/home/SeaFinder";
import { TypeList } from "@/components/home/TypeList";
import { Broker } from "@/components/home/Broker";
import { LocalGuide } from "@/components/home/LocalGuide";
import { Footer } from "@/components/home/Footer";
import { getHomeData } from "@/lib/home-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Imóveis Capão Novo | Imobiliária em Capão Novo, RS",
  description: "Imobiliária em Capão Novo (RS) especializada em casas, apartamentos e terrenos à venda. Curadoria local, atendimento direto e boas oportunidades no litoral.",
});

export default async function Home() {
  const { total, latest, sea, types } = await getHomeData();

  return (
    <main className="min-h-screen">
      <Header />
      <Hero total={total} />
      <NewListings items={latest} />
      <BarraNorteBanner sectionClassName="pb-[clamp(64px,9vw,128px)]" containerClassName="wrap" />
      <SeaFinder ranges={sea} />
      <TypeList types={types} />
      <Broker />
      <LocalGuide />
      <Footer />
    </main>
  );
}
