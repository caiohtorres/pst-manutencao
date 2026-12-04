"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * Animações gerais da página, ligadas por atributos:
 * - [data-reveal]      blocos sobem e aparecem;
 * - h2 das seções      linhas do título sobem por trás de uma máscara;
 * - [data-parallax]    imagem se desloca mais devagar que a rolagem (valor = intensidade);
 * - [data-tiles]       filhos se revelam com uma "cortina" em sequência.
 */
export default function ScrollReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const scope = root.current;
        if (!scope) return;

        gsap.utils.toArray<HTMLElement>("[data-reveal]", scope).forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 26 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              ease: "power2.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            },
          );
        });

        const splits = gsap.utils
          .toArray<HTMLElement>("section h2", scope)
          .map((title) =>
            SplitText.create(title, {
              type: "lines",
              mask: "lines",
              linesClass: "split-line",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 105,
                  duration: 1,
                  ease: "power4.out",
                  stagger: 0.1,
                  scrollTrigger: { trigger: title, start: "top 85%", once: true },
                }),
            }),
          );

        gsap.utils.toArray<HTMLElement>("[data-parallax]", scope).forEach((element) => {
          const amount = Number(element.dataset.parallax) || 8;
          gsap.fromTo(
            element,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: {
                trigger: element.parentElement ?? element,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-tiles]", scope).forEach((group) => {
          gsap.fromTo(
            group.children,
            { clipPath: "inset(100% 0% 0% 0% round 1.5rem)", y: 40 },
            {
              clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
              y: 0,
              duration: 1.1,
              ease: "power3.inOut",
              stagger: 0.12,
              clearProps: "clipPath",
              scrollTrigger: { trigger: group, start: "top 82%", once: true },
            },
          );
        });

        return () => splits.forEach((split) => split.revert());
      });

      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
