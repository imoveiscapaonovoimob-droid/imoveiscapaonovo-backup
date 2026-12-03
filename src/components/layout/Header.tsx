"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WHATSAPP_MESSAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Imóveis", href: "/imoveis-capao-novo" },
  { label: "Casas", href: "/casas-capao-novo" },
  { label: "Apartamentos", href: "/apartamentos-capao-novo" },
  { label: "Condomínios fechados", href: "/imoveis-condominios" },
  { label: "Condomínios residenciais", href: "/condominios" },
  { label: "Barra Norte", href: "/barra-norte" },
  { label: "Blog", href: "/blog" },
];

export const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // transparente só no topo do início, onde o fundo é o céu da foto
  const solid = pathname !== "/" || scrolled || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const bar = "mx-auto block h-[1.5px] w-[22px] bg-current transition-transform duration-200 ease-out move-safe";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 text-primary transition-[background-color,box-shadow] duration-200",
          solid && "bg-white shadow-[0_1px_0_var(--color-linha)]",
        )}
      >
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 flex-col leading-none">
            <span className="font-serif text-2xl">Imóveis</span>
            <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6b500f]">Capão Novo</span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-5 text-sm font-medium min-[1240px]:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="whitespace-nowrap py-2 transition-colors duration-150 hover:text-secondary aria-[current=page]:text-secondary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href={WHATSAPP_MESSAGES.geral}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid !hidden shrink-0 min-[1240px]:!inline-flex"
          >
            Falar no WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-movel"
            aria-label="Menu"
            className="flex h-11 w-11 flex-col justify-center gap-[5px] rounded-full min-[1240px]:hidden"
          >
            <span className={cn(bar, menuOpen && "translate-y-[3.25px] rotate-45")} />
            <span className={cn(bar, menuOpen && "-translate-y-[3.25px] -rotate-45")} />
          </button>
        </div>
      </header>

      <nav
        id="menu-movel"
        aria-label="Menu"
        className={cn(
          "fixed inset-x-0 bottom-0 top-[76px] z-[210] flex flex-col overflow-y-auto overscroll-contain bg-white pt-3 pb-10 text-primary min-[1240px]:hidden",
          "px-[clamp(20px,5vw,64px)] transition-[opacity,translate,visibility] duration-[250ms] ease-drawer move-safe",
          menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0",
        )}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="border-b border-linha py-3.5 font-serif text-[26px] active:text-secondary"
          >
            {link.label}
          </Link>
        ))}
        <a href={WHATSAPP_MESSAGES.geral} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-6 shrink-0">
          Falar no WhatsApp
        </a>
      </nav>
    </>
  );
};
