"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
import { SITE } from "@/src/data/site";

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // Ao aparecer, o divisor faz uma "varredura" sozinho para mostrar que dá para arrastar
  useGSAP(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const state = { value: 50 };
      const sweep = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.inOut" },
        onUpdate: () => {
          if (!touched.current) setPosition(Math.round(state.value));
        },
      });
      sweep
        .to(state, { value: 82, duration: 0.9 })
        .to(state, { value: 18, duration: 1.2 })
        .to(state, { value: 50, duration: 0.8 });
      ScrollTrigger.create({
        trigger: frame,
        start: "top 70%",
        once: true,
        onEnter: () => sweep.play(),
      });
    });
    return () => media.revert();
  });
  const comparison = SITE.beforeAfter;
  const hasImages = Boolean(comparison.beforeSrc && comparison.afterSrc);

  if ("showcaseSrc" in comparison && comparison.showcaseSrc) {
    return (
      <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-brand-orange">Antes e depois</p>
          <h3 className="mt-4 font-display text-4xl leading-[0.98] tracking-[-0.055em] sm:text-5xl">
            Uma limpeza que
            <br />faz diferença.
          </h3>
          <p className="mt-5 max-w-sm text-sm leading-6 text-ink/60">
            Exemplo ilustrativo de uma cuba de lavadora antes e depois da higienização.
          </p>
        </div>
        <figure className="overflow-hidden rounded-[1.75rem] border border-brand-orange/25 bg-[#F6F4EF] p-2 shadow-[0_24px_80px_rgba(230,120,23,.12)]" data-reveal>
          <Image
            src={comparison.showcaseSrc}
            alt="Imagem ilustrativa de uma cuba de lavadora antes e depois da higienização."
            width={800}
            height={800}
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="h-auto w-full rounded-[1.25rem]"
          />
        </figure>
      </div>
    );
  }

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div data-reveal>
        <p className="text-xs uppercase tracking-[0.22em] text-brand-orange">
          Um olhar por dentro
        </p>
        <h3 className="mt-4 font-display text-4xl leading-[0.98] tracking-[-0.055em] sm:text-5xl">
          Antes e depois,
          <br />
          lado a lado.
        </h3>
        <p className="mt-5 max-w-sm text-sm leading-6 text-ink/55">
          Arraste o controle para comparar. Quando você adicionar as fotos reais,
          este espaço mostra a transformação do serviço.
        </p>
        <p className="mt-5 text-xs text-ink/40">
          Fotos: <code>public/images/trabalhos/</code> · ajuste os caminhos em
          <code> src/data/site.ts</code>.
        </p>
      </div>

      <div ref={frameRef} className="relative overflow-hidden rounded-[1.75rem] border border-ink/10 bg-surface-2" data-reveal>
        <div className="relative aspect-[4/3] select-none overflow-hidden">
          {hasImages ? (
            <>
              <Image
                src={comparison.beforeSrc}
                alt={comparison.beforeAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <Image
                  src={comparison.afterSrc}
                  alt={comparison.afterAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-[linear-gradient(135deg,#1b2445,#111629_65%,#151b2d)]" />
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_45%_45%,rgba(230,120,23,.22),transparent_48%),linear-gradient(135deg,#30334a,#14182a_75%)]"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              />
              <div className="absolute inset-0 grid place-items-center">
                <div className="rounded-2xl border border-dashed border-white/25 bg-[#080b1d]/45 px-6 py-5 text-center backdrop-blur-sm">
                  <span className="block font-display text-xl">Comparação de lavadora</span>
                  <span className="mt-2 block text-xs text-white/50">Substitua pelo antes e depois de um serviço real</span>
                </div>
              </div>
            </>
          )}

          <span className="absolute left-4 top-4 rounded-full bg-[#080b1d]/70 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur">
            Depois
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-[#080b1d]/70 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur">
            Antes
          </span>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white shadow-[0_0_16px_rgba(255,255,255,.8)]"
            style={{ left: `${position}%` }}
          >
            <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-brand-orange text-sm font-semibold text-[#11111a] shadow-lg">
              ↔
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(event) => {
              touched.current = true;
              setPosition(Number(event.target.value));
            }}
            aria-label="Deslize para comparar o antes e o depois"
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-orange"
          />
        </div>
      </div>
    </div>
  );
}

export default function WorkSection() {
  return (
    <section
      id="trabalhos"
      aria-labelledby="work-title"
      className="bg-surface-0 px-6 py-24 text-ink sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
          <div data-reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-brand-orange">Resultado real</p>
            <h2 id="work-title" className="mt-4 font-display text-5xl tracking-[-0.06em] sm:text-6xl">
              Higienização por dentro.
              <br />
              <span className="text-ink/45">Resultado visível.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-ink/55" data-reveal>
            Um exemplo real do cuidado aplicado aos eletrodomésticos atendidos pela PST.
          </p>
        </div>
        <BeforeAfter />
      </div>
    </section>
  );
}
