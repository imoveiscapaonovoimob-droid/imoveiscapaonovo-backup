import React from "react";
import Link from "next/link";

const STATS = [
  { value: "+7,9%", label: "Valorização ao ano, 2ª maior do litoral norte" },
  { value: "R$ 3.700-7.700", label: "Preço do m² em Capão Novo, conforme localização" },
  { value: "R$ 1,9 Bi", label: "VGV 2025, maior do litoral norte" },
  { value: "5-8%", label: "Aluguel de temporada, estimativa realista" },
];

const REASONS = [
  ["Crescimento populacional constante", "Aumento real na procura por moradia fixa e veraneio de qualidade no litoral norte."],
  ["Alta procura por imóveis", "Demanda aquecida que garante liquidez e rentabilidade para investidores atentos."],
  ["Infraestrutura em expansão", "Investimentos públicos e privados transformando a orla e os acessos da região."],
  ["Valorização contínua", "Histórico sólido de valorização patrimonial acima da média do mercado imobiliário."],
];

function Item({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-linha">
      <summary className="flex list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
        <h3 className="text-[22px] leading-snug">{title}</h3>
        <span aria-hidden="true" className="text-2xl text-accent transition-transform duration-200 ease-out group-open:rotate-45 move-safe">+</span>
      </summary>
      <div className="flex max-w-[68ch] flex-col gap-4 pb-7 text-texto">{children}</div>
    </details>
  );
}

const textLink = "self-start link-sublinhado text-primary";

export const LocalGuide = () => {
  return (
    <section className="pb-[clamp(64px,9vw,112px)]">
      <div className="wrap">
        <h2 className="mb-5 text-[clamp(34px,4.4vw,58px)] leading-[1.08]">Tudo sobre imóveis em Capão Novo</h2>
        <div className="mb-10 flex max-w-[68ch] flex-col gap-3 text-[17px] text-texto">
          <p>
            Seja para morar ou investir, Capão Novo oferece opções para todos os perfis. Aqui você encontra segurança,
            lazer e rentabilidade no mesmo lugar.
          </p>
          <p>
            Somos a imobiliária em Capão Novo focada em curadoria: cada imóvel do nosso portfólio passa por uma análise
            de localização, documentação e potencial de valorização antes de chegar até você.
          </p>
        </div>

        <div className="border-t border-linha">
          <Item title="Por que investir em Capão Novo?">
            <p>
              O mercado imobiliário de Capão Novo vive um dos seus melhores ciclos de valorização. A combinação de
              infraestrutura em expansão e alta procura por qualidade de vida impulsiona os preços.
            </p>
            <dl className="grid gap-5 py-2 sm:grid-cols-2">
              {STATS.map((s) => (
                <div key={s.value} className="flex flex-col-reverse">
                  <dt className="text-sm">{s.label}</dt>
                  <dd className="font-serif text-3xl text-primary tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p>Frente-mar valoriza 30-50% a mais que a média.</p>
            {REASONS.map(([title, desc]) => (
              <p key={title}><strong className="font-semibold text-primary">{title}.</strong> {desc}</p>
            ))}
            <p className="text-sm">Estimativas de mercado regional.</p>
          </Item>

          <Item title="Casas à Venda em Capão Novo">
            <p>
              Nossas casas em Capão Novo possuem terrenos amplos e excelente localização. Elas garantem o melhor
              custo-benefício para quem quer tranquilidade perto do mar.
            </p>
            <Link href="/casas-capao-novo" className={textLink}>Ver casas à venda em Capão Novo</Link>
          </Item>

          <Item title="Apartamentos à Venda em Capão Novo">
            <p>
              Ideais para quem valoriza praticidade e segurança. Selecionamos opções perto da praia, ideais para gerar
              renda extra ou passar o verão.
            </p>
            <Link href="/apartamentos-capao-novo" className={textLink}>Ver apartamentos à venda em Capão Novo</Link>
          </Item>

          <Item title="Terrenos em Capão Novo">
            <p>
              Com o crescimento constante da região, comprar um terreno em Capão Novo hoje representa uma das maiores
              oportunidades de investimento do litoral norte, com alto potencial de valorização patrimonial nos próximos anos.
            </p>
            <Link href="/terrenos-capao-novo" className={textLink}>Ver terrenos à venda em Capão Novo</Link>
          </Item>

          <Item title="Localização, perfil dos imóveis e infraestrutura">
            <p><strong className="font-semibold text-primary">Qualidade de vida.</strong> Infraestrutura completa, segurança e tranquilidade o ano todo.</p>
            <p><strong className="font-semibold text-primary">Rentabilidade.</strong> Mercado em expansão com alta demanda na temporada.</p>
            <p>Imóveis com excelente padrão construtivo, perfeitos para famílias que buscam espaço, conforto e proximidade com a praia.</p>
            <p>Comércio ativo, mercados, farmácias e espaços de lazer bem preservados que garantem comodidade sem precisar ir a outras praias.</p>
            <Link href="/imoveis-condominios" className={textLink}>Ver imóveis em condomínio fechado</Link>
          </Item>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
          <li><Link href="/guia" className="link-sublinhado">Guia de Capão Novo</Link></li>
          <li><Link href="/blog/investir-capao-da-canoa" className="link-sublinhado">Por que investir em Capão da Canoa agora?</Link></li>
          <li><Link href="/blog/melhores-imoveis-frente-mar-2026" className="link-sublinhado">Os melhores imóveis frente-mar de 2026</Link></li>
        </ul>
      </div>
    </section>
  );
};
