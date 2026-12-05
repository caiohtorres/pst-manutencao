"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const perforations = [
  ...Array.from({ length: 12 }, (_, index) => ({ radius: 34, angle: (index / 12) * 360 })),
  ...Array.from({ length: 18 }, (_, index) => ({ radius: 53, angle: (index / 18) * 360 + 8 })),
  ...Array.from({ length: 24 }, (_, index) => ({ radius: 68, angle: (index / 24) * 360 + 4 })),
];

function polarPoint(radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  const round = (value: number) => Math.round(value * 100) / 100;
  return {
    x: round(200 + Math.cos(radians) * radius),
    y: round(276 + Math.sin(radians) * radius),
  };
}

export default function WasherVisual() {
  const drumRef = useRef<SVGGElement>(null);
  const haloRef = useRef<SVGCircleElement>(null);

  useGSAP(() => {
    const drum = drumRef.current;
    if (!drum) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(drum, {
        rotation: 360,
        svgOrigin: "200 276",
        duration: 7.5,
        ease: "none",
        repeat: -1,
      });

      if (haloRef.current) {
        gsap.to(haloRef.current, {
          opacity: 0.26,
          scale: 1.035,
          transformOrigin: "50% 50%",
          duration: 2.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    });

    return () => media.revert();
  });

  return (
    <div data-hero="visual" className="relative mx-auto aspect-square w-full max-w-[600px]">
      <div aria-hidden="true" className="absolute inset-[5%] rounded-full border border-ink/[0.08]" />
      <div aria-hidden="true" className="absolute inset-[15%] rounded-full border border-brand-orange/20" />
      <div aria-hidden="true" className="absolute inset-[25%] rounded-full bg-brand-orange/10 blur-3xl" />

      <svg
        viewBox="0 0 400 500"
        role="img"
        aria-label="Ilustração detalhada de uma máquina de lavar com o tambor girando."
        className="absolute inset-[4%] h-[92%] w-[92%] overflow-visible drop-shadow-[0_28px_48px_rgba(0,0,0,0.2)]"
      >
        <defs>
          <linearGradient id="washer-body" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="var(--surface-2)" stopOpacity=".92" />
            <stop offset=".48" stopColor="var(--surface-1)" stopOpacity=".96" />
            <stop offset="1" stopColor="#E67817" stopOpacity=".12" />
          </linearGradient>
          <radialGradient id="washer-glass">
            <stop offset="0" stopColor="#18267E" stopOpacity=".58" />
            <stop offset=".74" stopColor="#18267E" stopOpacity=".78" />
            <stop offset="1" stopColor="#E67817" stopOpacity=".35" />
          </radialGradient>
        </defs>

        <ellipse cx="200" cy="458" rx="112" ry="14" fill="currentColor" opacity=".08" />
        <path d="M119 425v27m162-27v27" stroke="currentColor" strokeOpacity=".55" strokeWidth="12" strokeLinecap="round" />
        <path d="M108 451h23m138 0h23" stroke="#E67817" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />

        <rect x="72" y="36" width="256" height="401" rx="34" fill="url(#washer-body)" stroke="currentColor" strokeOpacity=".82" strokeWidth="3" />
        <path d="M80 73q0-29 30-29h180q30 0 30 29v341q0 15-13 22" fill="none" stroke="white" strokeOpacity=".12" strokeWidth="2" />
        <rect x="81" y="45" width="238" height="383" rx="27" fill="none" stroke="currentColor" strokeOpacity=".2" />
        <path d="M89 139h222" stroke="currentColor" strokeOpacity=".3" strokeWidth="1.5" />

        <rect x="91" y="58" width="218" height="70" rx="17" fill="currentColor" fillOpacity=".075" stroke="currentColor" strokeOpacity=".28" />
        <rect x="100" y="68" width="103" height="49" rx="7" fill="currentColor" fillOpacity=".055" stroke="currentColor" strokeOpacity=".2" />
        <path d="M108 77h87" stroke="currentColor" strokeOpacity=".14" />
        <rect x="108" y="81" width="76" height="27" rx="5" fill="#18267E" fillOpacity=".62" stroke="#E67817" strokeOpacity=".9" />
        <path d="M116 98h40m-40-9h20" stroke="white" strokeOpacity=".85" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="278" cy="91" r="23" fill="currentColor" fillOpacity=".1" stroke="#E67817" strokeOpacity=".95" strokeWidth="2" />
        <circle cx="278" cy="91" r="15" fill="none" stroke="currentColor" strokeOpacity=".68" strokeWidth="1.4" />
        <path d="M278 73v4m13 14h-4m-9 18v-4m-13-14h4" stroke="#E67817" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="306" cy="119" r="2.5" fill="#E67817" />
        <circle cx="295" cy="119" r="2.5" fill="currentColor" opacity=".48" />

        <circle ref={haloRef} cx="200" cy="276" r="126" fill="#E67817" opacity=".16" />
        <circle cx="200" cy="276" r="111" fill="currentColor" fillOpacity=".07" stroke="currentColor" strokeOpacity=".66" strokeWidth="4" />
        <circle cx="200" cy="276" r="103" fill="none" stroke="#E67817" strokeOpacity=".88" strokeWidth="2" />
        <circle cx="200" cy="276" r="96" fill="url(#washer-glass)" stroke="currentColor" strokeOpacity=".9" strokeWidth="8" />
        <circle cx="200" cy="276" r="87" fill="none" stroke="#E67817" strokeOpacity=".72" strokeWidth="1.5" />

        <g ref={drumRef}>
          <circle cx="200" cy="276" r="78" fill="currentColor" fillOpacity=".035" />
          <circle cx="200" cy="276" r="72" fill="none" stroke="currentColor" strokeOpacity=".24" strokeWidth="1" strokeDasharray="1 6" />
          {perforations.map(({ radius, angle }, index) => {
            const point = polarPoint(radius, angle);
            return (
              <circle
                key={`${radius}-${index}`}
                cx={point.x}
                cy={point.y}
                r={radius === 68 ? 1.45 : 1.9}
                fill={index % 4 === 0 ? "#E67817" : "currentColor"}
                opacity={index % 4 === 0 ? 0.78 : 0.35}
              />
            );
          })}
          <path d="M151 242c14-24 53-32 73-13 15 14 11 33-7 42-12 6-29 4-36 16-8 12 1 27 19 31" fill="none" stroke="#E67817" strokeOpacity=".82" strokeWidth="3" strokeLinecap="round" />
          <path d="M239 311c-15 16-43 18-59 6" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
          <circle cx="200" cy="276" r="14" fill="currentColor" fillOpacity=".08" stroke="#E67817" strokeOpacity=".8" strokeWidth="1.5" />
          <circle cx="200" cy="276" r="5" fill="#E67817" fillOpacity=".8" />
        </g>

        <path d="M148 210c16-17 54-27 83-17" fill="none" stroke="white" strokeOpacity=".38" strokeWidth="6" strokeLinecap="round" />
        <circle cx="200" cy="276" r="89" fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="1" />
        <path d="M282 207a104 104 0 0 1 20 42" fill="none" stroke="#E67817" strokeWidth="4" strokeLinecap="round" />
        <path d="M94 269q-8 7-5 17l6 17" fill="currentColor" fillOpacity=".16" stroke="currentColor" strokeOpacity=".55" strokeWidth="2" />
        <path d="M306 269q8 7 5 17l-6 17" fill="currentColor" fillOpacity=".16" stroke="currentColor" strokeOpacity=".55" strokeWidth="2" />
        <circle cx="200" cy="165" r="3" fill="#E67817" />
        <circle cx="311" cy="276" r="3" fill="#E67817" />
        <circle cx="200" cy="387" r="3" fill="#E67817" />
        <circle cx="89" cy="276" r="3" fill="#E67817" />

        <path d="M328 187h22v72h-22" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".42" strokeWidth="1.5" />
        <path d="M336 201h7v43h-7" fill="none" stroke="#E67817" strokeOpacity=".95" strokeWidth="3" />
        <path d="M84 407h232" stroke="currentColor" strokeOpacity=".12" />
      </svg>

      <p className="absolute right-[2%] top-[8%] hidden text-[10px] uppercase tracking-[0.24em] text-ink/40 sm:block">
        Lavadoras · 01
      </p>
      <p className="absolute bottom-[7%] right-[5%] hidden text-[10px] uppercase tracking-[0.24em] text-ink/40 sm:block">
        Tambor em movimento
      </p>
    </div>
  );
}
