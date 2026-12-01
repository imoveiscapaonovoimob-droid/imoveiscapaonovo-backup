import React from "react";
import { WHATSAPP_MESSAGES } from "@/lib/constants";

export const CTA = () => {
  return (
    <section className="bg-primary py-[clamp(64px,9vw,128px)] text-white">
      <div className="wrap flex flex-col items-start gap-6">
        <h2 className="max-w-[16ch] text-[clamp(36px,5vw,68px)] leading-[1.05] text-white">
          Deseja investir em <em>Capão Novo?</em>
        </h2>
        <p className="max-w-[48ch] text-lg text-white/80">
          Fale com um especialista e receba as oportunidades de investimento no litoral norte gaúcho.
        </p>
        <a href={WHATSAPP_MESSAGES.investir} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
          Falar no WhatsApp
        </a>
        <p className="mt-6 text-sm text-white/70">2 anos de mercado · CRECI-RS 85.784F</p>
      </div>
    </section>
  );
};

export default CTA;
