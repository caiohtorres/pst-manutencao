"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/src/data/site";

export default function RotatingAppliance() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SITE.hero.rotatingAppliances.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      key={SITE.hero.rotatingAppliances[index]}
      className="inline-block min-w-[8ch] font-semibold text-brand-orange [animation:word-enter_300ms_ease-out_both]"
      aria-live="off"
    >
      {SITE.hero.rotatingAppliances[index]}
    </span>
  );
}
