"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollGear from "@/components/scroll-gear";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  {
    number: "01",
    title: "Conte o que aconteceu",
    description: "Mande uma mensagem ou envie o formulário com aparelho e descrição do problema.",
  },
  {
    number: "02",
    title: "Converse sobre o orçamento",
    description: "O Pablo entende o caso e explica a avaliação e as opções para o reparo.",
  },
  {
    number: "03",
    title: "Combine o atendimento",
    description: "Com o orçamento alinhado, vocês combinam como seguir com o serviço em Lavras.",
  },
];

export default function HowItWorksSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;
      const line = grid.querySelector<HTMLElement>("[data-step-line]");
      const badges = gsap.utils.toArray<HTMLElement>("[data-step-badge]", grid);
      const cards = gsap.utils.toArray<HTMLElement>("[data-step-card]", grid);

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(cards, {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: grid, start: "top 85%", once: true },
        });
      });

      // A linha laranja percorre as etapas e acende cada número quando passa por ele
      media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (!line) return;
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: grid, start: "top 70%", end: "bottom 55%", scrub: 0.6 },
        });
        timeline.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
        badges.forEach((badge, index) => {
          timeline.to(
            badge,
            {
              backgroundColor: "#e67817",
              borderColor: "#e67817",
              color: "#11111a",
              scale: 1.12,
              duration: 0.08,
            },
            (index / Math.max(1, badges.length - 1)) * 0.96,
          );
        });
      });

      return () => media.revert();
    },
    { scope: gridRef },
  );

  return (
    <section aria-labelledby="how-title" className="relative overflow-hidden bg-surface-0 px-6 py-24 text-ink sm:px-10 sm:py-32 lg:px-14">
      {/* Par de engrenagens encaixadas: giram em sentidos opostos com a rolagem */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 top-10 h-64 w-72 sm:right-4 sm:top-16 lg:right-[8%]">
        <ScrollGear teeth={14} turns={0.6} className="absolute right-0 top-0 size-44 text-brand-orange/25 sm:size-56 sm:text-brand-orange/50" />
        <ScrollGear teeth={10} turns={-0.84} className="absolute left-[4.5rem] top-[8.3rem] size-28 text-ink/15 sm:left-0 sm:text-ink/25 sm:top-[9.8rem] sm:size-36" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div data-reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-brand-orange">Como funciona</p>
          <h2 id="how-title" className="mt-4 max-w-2xl font-display text-5xl leading-[0.98] tracking-[-0.06em] sm:text-6xl">
            Um caminho simples,
            <br />
            do contato ao conserto.
          </h2>
        </div>
        <div ref={gridRef} className="relative mt-12 grid gap-4 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[3.5rem] right-[calc((100%_-_2rem)/3_-_3.5rem)] top-[3.5rem] z-10 hidden h-[2px] bg-ink/10 md:block"
          >
            <div data-step-line className="h-full origin-left bg-brand-orange" />
          </div>
          {steps.map((step) => (
            <article key={step.number} data-step-card className="relative rounded-[1.5rem] border border-ink/10 bg-surface-2/60 p-6 backdrop-blur-sm sm:p-8">
              <span
                data-step-badge
                className="relative z-20 grid size-12 place-items-center rounded-full border border-brand-orange/40 bg-surface-0 font-display text-sm tracking-[0.12em] text-brand-orange"
              >
                {step.number}
              </span>
              <h3 className="mt-7 font-display text-2xl tracking-[-0.04em]">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/55">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
