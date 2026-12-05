"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FridgeScrollVisualProps = {
  className?: string;
};

export default function FridgeScrollVisual({ className = "" }: FridgeScrollVisualProps) {
  const visualRef = useRef<HTMLDivElement>(null);
  const doorRef = useRef<SVGGElement>(null);

  useGSAP(
    () => {
      const visual = visualRef.current;
      const door = doorRef.current;
      if (!visual || !door) return;

      const section = visual.closest("section") ?? visual;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          door,
          { scaleX: 1 },
          {
            scaleX: 0.42,
            svgOrigin: "58 138",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              end: "bottom 28%",
              scrub: 0.8,
            },
          },
        );
      });

      return () => media.revert();
    },
    { scope: visualRef },
  );

  return (
    <div ref={visualRef} aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg viewBox="0 0 260 450" className="h-full w-full overflow-visible drop-shadow-[0_22px_38px_rgba(0,0,0,0.18)]">
        <ellipse cx="130" cy="435" rx="90" ry="11" fill="currentColor" opacity=".22" />
        <path d="M83 412v18m94-18v18" stroke="currentColor" strokeOpacity=".52" strokeWidth="9" strokeLinecap="round" />

        <rect x="46" y="14" width="168" height="412" rx="16" fill="currentColor" fillOpacity=".09" stroke="currentColor" strokeOpacity=".58" strokeWidth="2.5" />
        <rect x="53" y="21" width="154" height="397" rx="12" fill="none" stroke="currentColor" strokeOpacity=".12" />

        {/* O interior fica atrás da porta e aparece conforme ela abre. */}
        <rect x="59" y="25" width="142" height="225" rx="8" fill="#18267E" fillOpacity=".18" stroke="#E67817" strokeOpacity=".28" />
        <path d="M67 91h127m-127 65h127m-127 65h127" stroke="currentColor" strokeOpacity=".62" strokeWidth="3.5" />
        <path d="M74 87h112m-112 65h112m-112 65h112" stroke="#E67817" strokeOpacity=".42" strokeWidth="1.2" />
        <path d="M72 48v184m116-184v184" stroke="currentColor" strokeOpacity=".18" />
        <rect x="88" y="58" width="26" height="28" rx="4" fill="currentColor" fillOpacity=".17" stroke="currentColor" strokeOpacity=".38" />
        <rect x="145" y="112" width="31" height="30" rx="4" fill="#E67817" fillOpacity=".12" stroke="#E67817" strokeOpacity=".38" />
        <path d="M95 67h12m-12 6h9m49 49h15m-15 6h11" stroke="currentColor" strokeOpacity=".48" strokeWidth="1.5" strokeLinecap="round" />

        <path d="M58 254h144" stroke="currentColor" strokeOpacity=".42" strokeWidth="2" />
        <rect x="59" y="262" width="142" height="145" rx="7" fill="currentColor" fillOpacity=".035" stroke="currentColor" strokeOpacity=".24" />
        <path d="M76 276h108m-108 6h108" stroke="currentColor" strokeOpacity=".13" />
        <rect x="174" y="314" width="7" height="43" rx="3.5" fill="none" stroke="#E67817" strokeOpacity=".68" strokeWidth="2" />
        <path d="M72 384h116" stroke="currentColor" strokeOpacity=".12" />

        {/* Porta articulada no lado esquerdo; o puxador acompanha a abertura. */}
        <g ref={doorRef}>
          <rect x="57" y="23" width="145" height="230" rx="10" fill="var(--surface-1)" stroke="currentColor" strokeOpacity=".82" strokeWidth="3" />
          <path d="M66 34h124v202H66z" fill="currentColor" fillOpacity=".035" stroke="currentColor" strokeOpacity=".16" />
          <path d="M69 40h116" stroke="white" strokeOpacity=".12" strokeWidth="2" />
          <rect x="177" y="72" width="10" height="66" rx="5" fill="currentColor" fillOpacity=".2" stroke="#E67817" strokeOpacity=".96" strokeWidth="1.8" />
          <path d="M182 81v48" stroke="#E67817" strokeOpacity=".92" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M64 68v143" stroke="currentColor" strokeOpacity=".2" strokeWidth="2" />
          <circle cx="58" cy="76" r="3" fill="#E67817" />
          <circle cx="58" cy="222" r="3" fill="#E67817" />
          <path d="M72 239h114" stroke="currentColor" strokeOpacity=".12" />
        </g>

        <path d="M46 40h-6m6 206h-6" stroke="#E67817" strokeOpacity=".62" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
