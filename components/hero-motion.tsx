"use client";

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, useGSAP);

/**
 * Entrada do hero: linhas do título sobem por trás de uma máscara,
 * o resto entra em sequência e a ilustração da lavadora aparece.
 * Não renderiza nada; age sobre os elementos marcados com data-hero.
 */
export default function HeroMotion() {
  useGSAP(() => {
    const root = document.documentElement;
    const release = () => root.classList.remove("intro-pending");

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const title = document.querySelector<HTMLElement>('[data-hero="title"]');
      const parts = gsap.utils.toArray<HTMLElement>(
        '[data-hero="eyebrow"], [data-hero="kicker"], [data-hero="text"], [data-hero="actions"] > *, [data-hero="meta"]',
      );
      const visual = document.querySelector<HTMLElement>('[data-hero="visual"]');
      if (!title) {
        release();
        return;
      }

      // aria "none": o slogan é um <p>, e aria-label não é permitido em
      // parágrafos. Como só dividimos em linhas (palavras inteiras), leitores
      // de tela e agentes de IA continuam lendo o texto normalmente.
      const split = SplitText.create(title, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        aria: "none",
      });

      gsap.set([...parts, visual].filter(Boolean), { autoAlpha: 0 });
      release();

      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
      timeline
        .from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.1)
        .to(parts.slice(0, 2), { autoAlpha: 1, duration: 0.6, stagger: 0.08 }, 0)
        .fromTo(parts.slice(0, 2), { y: 14 }, { y: 0, duration: 0.8, stagger: 0.08 }, 0)
        .fromTo(parts.slice(2), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.55);

      if (visual) {
        timeline.fromTo(
          visual,
          { autoAlpha: 0, scale: 0.86 },
          { autoAlpha: 1, scale: 1, rotation: 0, duration: 1.6, ease: "expo.out" },
          0.2,
        );
      }

      return () => split.revert();
    });

    media.add("(prefers-reduced-motion: reduce)", release);

    return () => media.revert();
  });

  return null;
}
