"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { gearProfile, meshPhases } from "@/lib/gear-path";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const GearCanvas = dynamic(() => import("./gear-canvas"), {
  ssr: false,
});

// Mesmo par de engrenagens da versão 3D, em SVG leve (celular / movimento reduzido)
const BIG = { teeth: 14, pitch: 28, cx: 59, cy: 41 };
const SMALL = { teeth: 8, pitch: 16 };
const TOOTH = 3.5;
const TOWARDS = 135; // no SVG o eixo Y desce: 135° = embaixo à esquerda
const phases = meshPhases(BIG.teeth, SMALL.teeth, TOWARDS);
const distance = BIG.pitch + SMALL.pitch + 1.5;
const smallCx = BIG.cx + Math.cos((TOWARDS * Math.PI) / 180) * distance;
const smallCy = BIG.cy + Math.sin((TOWARDS * Math.PI) / 180) * distance;

function StaticGear() {
  const bigRef = useRef<SVGGElement>(null);
  const smallRef = useRef<SVGGElement>(null);

  useGSAP(() => {
    const big = bigRef.current;
    const small = smallRef.current;
    if (!big || !small) return;

    const apply = (spin: number) => {
      gsap.set(big, { rotation: phases.a + spin, svgOrigin: `${BIG.cx} ${BIG.cy}` });
      gsap.set(small, {
        rotation: phases.b - spin * phases.ratio,
        svgOrigin: `${smallCx} ${smallCy}`,
      });
    };
    apply(0);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const state = { spin: 0 };
      gsap.to(state, {
        spin: 320,
        ease: "none",
        onUpdate: () => apply(state.spin),
        scrollTrigger: { start: 0, end: () => window.innerHeight * 1.8, scrub: 0.6 },
      });
    });
    return () => media.revert();
  });

  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label="Engrenagens laranja da PST Manutenção"
      className="size-[78%] drop-shadow-[0_18px_40px_rgba(230,120,23,0.28)]"
    >
      <g ref={bigRef}>
        <path
          d={gearProfile(BIG.teeth, BIG.pitch - TOOTH, BIG.pitch + TOOTH, 9.5, BIG.cx, BIG.cy)}
          fillRule="evenodd"
          fill="#E67817"
        />
      </g>
      <g ref={smallRef}>
        <path
          d={gearProfile(SMALL.teeth, SMALL.pitch - TOOTH, SMALL.pitch + TOOTH, 4.8, smallCx, smallCy)}
          fillRule="evenodd"
          fill="#C95F0A"
        />
      </g>
    </svg>
  );
}

export default function GearVisual() {
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const updateMode = () => {
      setShow3D(desktop.matches && !reducedMotion.matches);
    };

    updateMode();

    desktop.addEventListener("change", updateMode);
    reducedMotion.addEventListener("change", updateMode);

    return () => {
      desktop.removeEventListener("change", updateMode);
      reducedMotion.removeEventListener("change", updateMode);
    };
  }, []);

  return (
    <div data-hero="visual" className="relative mx-auto aspect-square w-full max-w-[600px]">
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full border border-ink/[0.08]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[19%] rounded-full border border-brand-orange/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[28%] rounded-full bg-brand-orange/10 blur-3xl"
      />

      {show3D ? (
        <GearCanvas />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <StaticGear />
        </div>
      )}

      <div className="absolute left-[4%] top-[6%] rounded-full border border-ink/10 bg-surface-0/80 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-ink/60 backdrop-blur">
        PST · Lavras, MG
      </div>
    </div>
  );
}