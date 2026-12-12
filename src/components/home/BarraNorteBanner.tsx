import React from "react";

const HREF =
  "https://barranortecapaovendas.com.br/?utm_source=imoveiscapaonovo&utm_medium=banner&utm_campaign=barra-norte";
const TITLE = "Barra Norte Capão da Canoa: lotes do Oceano Barra Norte";
const ALT =
  "Barra Norte, bairro planejado em Capão da Canoa: Oceano Barra Norte, 422 lotes em condomínio fechado a 900 m da praia. Oceano lançado, reservas abertas com Imóveis Capão Novo.";

interface BarraNorteBannerProps {
  sectionClassName?: string;
  containerClassName?: string;
}

export const BarraNorteBanner = ({
  sectionClassName = "py-24 bg-surface-container-low",
  containerClassName = "max-w-[1440px] mx-auto px-6 lg:px-10",
}: BarraNorteBannerProps) => {
  return (
    <section className={sectionClassName}>
      <div className={containerClassName}>
        {/* mesma aba e sem nofollow: o link também serve ao SEO do empreendimento */}
        <a href={HREF} title={TITLE} className="block">
          <picture>
            <source media="(max-width: 767px)" srcSet="/banners/banner-site-mobile.jpg?v=2" width={1080} height={1080} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/banners/banner-site-desktop.jpg?v=2"
              alt={ALT}
              width={2720}
              height={680}
              loading="lazy"
              className="w-full h-auto rounded-[8px]"
            />
          </picture>
        </a>
      </div>
    </section>
  );
};
