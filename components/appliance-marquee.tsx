"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { gearPath } from "@/lib/gear-path";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const items = [
  "Lavadoras",
  "Tanquinho",
  "Geladeiras",
  "Freezers",
  "Micro-ondas",
  "Purificadores",
  "Higienização",
];

const separatorGear = gearPath(10, 48, 36, 14);

/**
 * Faixa de aparelhos em loop. A rolagem da página acelera a faixa e
 * as engrenagens separadoras, como se a página "tocasse" o mecanismo.
 */
export default function ApplianceMarquee() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const track = root.querySelector<HTMLElement>(".marquee-track");
      const gears = root.querySelectorAll<SVGElement>(".marquee-gear");
      if (!track) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 36, repeat: -1 });
        const spin = gsap.to(gears, {
          rotation: 360,
          ease: "none",
          duration: 5,
          repeat: -1,
          transformOrigin: "50% 50%",
        });
        const skew = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3" });

        const trigger = ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onUpdate(self) {
            const velocity = self.getVelocity();
            const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(velocity) / 350);
            gsap.to([loop, spin], {
              timeScale: boost,
              duration: 0.2,
              overwrite: true,
              onComplete: () => {
                gsap.to([loop, spin], { timeScale: 1, duration: 1.4, ease: "power2.out" });
              },
            });
            skew(gsap.utils.clamp(-8, 8, velocity / -250));
          },
          onLeave: () => skew(0),
          onLeaveBack: () => skew(0),
        });

        return () => {
          trigger.kill();
          loop.kill();
          spin.kill();
        };
      });

      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label="Aparelhos atendidos: lavadoras, tanquinhos, geladeiras, freezers, micro-ondas, purificadores e higienização"
      className="overflow-hidden border-y border-ink/10 bg-surface-1 py-5 sm:py-7"
    >
      <div className="marquee-track flex w-max items-center will-change-transform" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span className="px-5 font-display text-2xl font-medium uppercase tracking-[-0.04em] text-ink/85 sm:px-8 sm:text-4xl lg:text-5xl">
                  {item}
                </span>
                <svg viewBox="0 0 100 100" className="marquee-gear size-4 shrink-0 text-brand-orange sm:size-6">
                  <path d={separatorGear} fillRule="evenodd" fill="currentColor" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
