"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type AnimatedStatProps = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
};

function formatValue(value: number, prefix: string, suffix: string) {
  const rounded = Math.round(value);
  const digits = rounded < 10 ? String(rounded).padStart(2, "0") : String(rounded);
  return `${prefix}${digits}${suffix}`;
}

export default function AnimatedStat({
  value,
  label,
  prefix = "",
  suffix = "",
}: AnimatedStatProps) {
  const numberRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const node = numberRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = formatValue(value, prefix, suffix);
      return;
    }

    const counter = { current: 0 };
    gsap.to(counter, {
      current: value,
      duration: 1.15,
      ease: "power2.out",
      scrollTrigger: { trigger: node, start: "top 88%", once: true },
      onUpdate: () => {
        if (numberRef.current) {
          numberRef.current.textContent = formatValue(counter.current, prefix, suffix);
        }
      },
    });
  }, { dependencies: [value, prefix, suffix], scope: numberRef });

  return (
    <div>
      <span
        ref={numberRef}
        aria-label={`${formatValue(value, prefix, suffix)} ${label}`}
        className="font-display text-4xl tracking-[-0.06em] text-ink sm:text-5xl"
      >
        {formatValue(0, prefix, suffix)}
      </span>
      <span className="mt-2 block max-w-28 text-xs leading-5 text-ink/45">
        {label}
      </span>
    </div>
  );
}
