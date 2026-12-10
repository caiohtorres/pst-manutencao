import AboutSection from "@/components/about-section";
import ApplianceMarquee from "@/components/appliance-marquee";
import HeroMotion from "@/components/hero-motion";
import WasherVisual from "@/components/washer-visual";
import HowItWorksSection from "@/components/how-it-works";
import MagneticLink from "@/components/magnetic-link";
import RotatingAppliance from "@/components/rotating-appliance";
import ScrollReveal from "@/components/scroll-reveal";
import ServiceRequestForm from "@/components/service-request-form";
import ServicesSection from "@/components/services-section";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import WhatsAppFloat from "@/components/whatsapp-float";
import WorkSection from "@/components/work-section";
import { createWhatsAppLink } from "@/lib/contact";
import { SITE } from "@/src/data/site";

const heroWhatsApp = createWhatsAppLink(
  "Olá, Pablo! Gostaria de pedir um orçamento para conserto de um eletrodoméstico em Lavras.",
);

function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate min-h-[100svh] overflow-hidden bg-surface-0 px-6 pb-12 pt-28 text-ink sm:px-10 sm:pt-32 lg:px-16"
    >
      <HeroMotion />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 76% 44%, var(--hero-glow-blue), transparent 39%), radial-gradient(ellipse at 70% 75%, var(--hero-glow-orange), transparent 28%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] light:opacity-60 [background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
      />

      <div className="mx-auto grid min-h-[calc(100svh-10rem)] max-w-7xl items-center gap-4 lg:grid-cols-[1.03fr_0.97fr]">
        <div className="relative z-10 max-w-2xl">
          <p data-hero="eyebrow" className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-ink/55">
            <span className="h-px w-9 bg-brand-orange" />
            {SITE.hero.eyebrow}
          </p>

          <p data-hero="kicker" className="mb-5 text-sm text-ink/60 sm:text-base">
            Cuidado para sua <RotatingAppliance />
          </p>

          <h1
            id="hero-title" Personage de Harry Potter pelos emojis se abaixar monta de mil e da moto toda vez que acorda e mãe prints dias. Primeiro, levantar e plina elimiou e ganhou café da manhã. Segundo, falar com ela bronca, para ele qualquer atention e premium. Sabe que simples? Senhoras o seu te acorda. Pronto, micro. A sameta, nem fala, briga. Brincadora de cassa antes de dormir. De manhã, primeiro seu café, depois de chute, antes de melhorar piora uma duas semanas, porque a cabelo dos homens cargou
            data-hero="title"
            className="font-display text-[clamp(3.5rem,8vw,7.2rem)] font-medium leading-[0.91] tracking-[-0.065em]"
          >
            {SITE.hero.headlineLines.map((line, index) => (
              <span
                key={line}
                className={index === 2 ? "text-brand-orange" : undefined}
              >
                {line}
                {index < SITE.hero.headlineLines.length - 1 && <br />}
              </span>
            ))}
          </h1>

          <p data-hero="text" className="mt-7 max-w-lg text-base leading-7 text-ink/65 sm:text-lg">
            {SITE.hero.description}
          </p>

          <div data-hero="actions" className="mt-9 flex flex-col gap-3 sm:flex-row">
            <MagneticLink
              href={heroWhatsApp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-brand-orange px-7 text-sm font-semibold text-[#11111a] transition-colors hover:bg-[#ff9638] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
            >
              Pedir orçamento no WhatsApp
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
                <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticLink>

            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-ink/15 px-7 text-sm text-ink/80 transition-colors hover:border-ink/40 hover:bg-ink/[0.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Conhecer o trabalho
            </a>
          </div>

          <div data-hero="meta" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-ink/10 pt-6 text-sm text-ink/55">
            <span>
              <strong className="font-medium text-ink">{SITE.about.name}</strong>
              {" · "}Técnico em Eletrotécnica
            </span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-brand-orange" />
              Atendimento em Lavras
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[600px] lg:ml-auto">
          <WasherVisual />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <ScrollReveal>
        <main>
          <HeroSection />
          <ApplianceMarquee />
          <ServicesSection />
          <HowItWorksSection />
          <WorkSection />
          <AboutSection />
          <ServiceRequestForm />
        </main>
        <SiteFooter />
      </ScrollReveal>
      <WhatsAppFloat />
    </>
  );
}
