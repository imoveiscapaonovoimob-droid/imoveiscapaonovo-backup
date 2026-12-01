import React from "react";
import Image from "next/image";
import { WHATSAPP_MESSAGES } from "@/lib/constants";

export const Broker = () => {
  return (
    <section className="py-[clamp(64px,9vw,128px)]">
      <div className="wrap grid items-center gap-[clamp(28px,6vw,96px)] md:grid-cols-2">
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-linha">
          <Image
            src="/images/corretor_escritorio.webp"
            alt="Lenine Kerber - Corretor Especialista"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="mb-5 text-[clamp(32px,4vw,52px)] leading-[1.08]">Você fala direto com quem conhece a região</h2>
          <p className="mb-7 max-w-[46ch] text-[17px] text-texto">
            Lenine Kerber, corretor em Capão Novo, CRECI-RS 85.784F, há 2 anos no mercado. Cada imóvel do portfólio passa
            por análise de localização, documentação e potencial de valorização.
          </p>
          <a href={WHATSAPP_MESSAGES.geral} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            Conversar com Lenine
          </a>
        </div>
      </div>
    </section>
  );
};
