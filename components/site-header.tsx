"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ThemeToggle from "@/components/theme-toggle";
import BrandLogo from "@/components/brand-logo";
import { SITE } from "@/src/data/site";
import { createWhatsAppLink } from "@/lib/contact";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const links = [
  { id: "inicio", label: "Início" },
  { id: "servicos", label: "Serviços" },
  { id: "trabalhos", label: "Trabalhos" },
  { id: "sobre", label: "Sobre o técnico" },
  { id: "orcamento", label: "Orçamento" },
];

export default function SiteHeader() {
  const lenis = useLenis();
  const [activeId, setActiveId] = useState("inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  // Barra laranja de progresso da leitura, presa à rolagem
  useGSAP(() => {
    if (!progressRef.current) return;
    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
  });

  useEffect(() => {
    const targets = links
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target instanceof HTMLElement) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-24% 0px -64% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    setMenuOpen(false);

    const section = document.getElementById(id);
    const target = section?.querySelector<HTMLElement>("h1, h2") ?? section;
    if (!target) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (lenis && !reducedMotion) {
      lenis.scrollTo(target, { offset: -112, duration: 1.05 });
    } else {
      target.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start",
      });
    }
  }

  const whatsappLink = createWhatsAppLink(
    "Olá, Pablo! Encontrei o site da PST e gostaria de conversar sobre um conserto.",
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/[0.08] bg-surface-0/75 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#inicio"
          onClick={(event) => navigate(event, "inicio")}
          aria-label={`${SITE.brand} — início`}
          className="flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
        >
          <BrandLogo variant="header" title="" className="h-11 w-[88px] sm:h-[52px] sm:w-[104px]" />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(event) => navigate(event, link.id)}
              aria-current={activeId === link.id ? "location" : undefined}
              className={`whitespace-nowrap text-xs transition-colors ${
                activeId === link.id
                  ? "text-brand-orange"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-brand-orange px-5 py-3 text-xs font-semibold text-[#11111a] transition-colors hover:bg-[#ff9638] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange sm:inline-flex"
          >
            Chamar no WhatsApp
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="relative grid size-11 place-items-center rounded-full border border-ink/15 text-ink lg:hidden"
          >
            <span className={`hamburger-line hamburger-line-top ${menuOpen ? "is-open" : ""}`} />
            <span className={`hamburger-line hamburger-line-bottom ${menuOpen ? "is-open" : ""}`} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Navegação móvel"
        aria-hidden={!menuOpen}
        className={`mobile-menu border-t border-ink/10 bg-surface-0/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden ${
          menuOpen ? "mobile-menu-open" : "mobile-menu-closed"
        }`}
      >
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(event) => navigate(event, link.id)}
            aria-current={activeId === link.id ? "location" : undefined}
            className="block border-b border-ink/[0.07] py-4 font-display text-lg text-ink/85"
          >
            {link.label}
          </a>
        ))}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          tabIndex={menuOpen ? 0 : -1}
          className="mt-5 inline-flex rounded-full bg-brand-orange px-5 py-3 text-sm font-semibold text-[#11111a]"
        >
          Chamar no WhatsApp
        </a>
      </nav>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]">
        <div ref={progressRef} className="h-full origin-left scale-x-0 bg-brand-orange" />
      </div>
    </header>
  );
}
