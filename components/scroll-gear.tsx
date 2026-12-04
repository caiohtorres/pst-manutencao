"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { gearPath } from "@/lib/gear-path";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ScrollGearProps = {
  className?: string;
  /** Número de dentes. Engrenagens que "encaixam" devem girar em sentidos opostos. */
  teeth?: number;
  /** Voltas completas enquanto a engrenagem atravessa a tela. Negativo = sentido anti-horário. */
  turns?: number;
  /** "line": só contorno; "solid": preenchida. */
  variant?: "line" | "solid";
};

/**
 * Engrenagem decorativa que gira presa à rolagem da página,
 * na mesma linguagem da engrenagem 3D do hero.
 */
export default function ScrollGear({
  className = "",
  teeth = 12,
  turns = 1,
  variant = "line",
}: ScrollGearProps) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const gear = ref.current;
      if (!gear) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          gear,
          { rotation: 0 },
          {
            rotation: 360 * turns,
            ease: "none",
            transformOrigin: "50% 50%",
            scrollTrigger: {
              trigger: gear,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      });

      return () => media.revert();
    },
    { scope: ref, dependencies: [turns] },
  );

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={`pointer-events-none ${className}`}
    >
      <path
        d={gearPath(teeth)}
        fillRule="evenodd"
        fill={variant === "solid" ? "currentColor" : "none"}
        stroke={variant === "line" ? "currentColor" : "none"}
        strokeWidth={variant === "line" ? 1.2 : 0}
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
      {variant === "line" && (
        <circle cx="50" cy="50" r="26" fill="none" stroke="currentColor" strokeWidth={0.6} strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
}
