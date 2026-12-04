"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
import { SITE } from "@/src/data/site";

function ImagePlaceholder({ title, path }: { title: string; path: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,rgba(230,120,23,.20),transparent_42%),linear-gradient(145deg,#182044,#0a0e20_72%)]">
      <div className="absolute inset-4 rounded-[1.35rem] border border-dashed border-white/20" />
      <div className="relative -mt-14 max-w-[80%] text-center">
        <span className="mx-auto mb-4 grid size-12 place-items-center rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange">
          +
        </span>
        <span className="block font-display text-lg text-white/85">{title}</span>
        <span className="mt-2 block break-all text-[10px] leading-5 text-white/40">
          Coloque sua foto aqui
          <br />
          {path}
        </span>
      </div>
    </div>
  );
}

export function WorkGallery() {
  const [activePhoto, setActivePhoto] = useState<(typeof SITE.works)[number] | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-case-card]", grid);
      const lanes = gsap.utils.toArray<HTMLElement>("[data-case-lane]", grid);
      const media = gsap.matchMedia();

      // Entrada: todos abrem como cortina, no mesmo ritmo, um após o outro
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cards,
          { clipPath: "inset(100% 0% 0% 0% round 1.5rem)", y: 60 },
          {
            clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
            y: 0,
            duration: 1.1,
            ease: "power3.inOut",
            stagger: 0.12,
            clearProps: "clipPath",
            scrollTrigger: { trigger: grid, start: "top 82%", once: true },
          },
        );
      });

      // Rolagem: colunas alternadas andam em sentidos opostos, presas à mesma rolagem
      media.add("(min-width: 640px) and (prefers-reduced-motion: no-preference)", () => {
        lanes.forEach((lane, index) => {
          const direction = index % 2 === 0 ? -1 : 1;
          gsap.fromTo(
            lane,
            { y: -40 * direction },
            {
              y: 40 * direction,
              ease: "none",
              scrollTrigger: { trigger: grid, start: "top bottom", end: "bottom top", scrub: 0.6 },
            },
          );
        });
      });

      return () => media.revert();
    },
    { scope: gridRef },
  );

  useEffect(() => {
    if (!activePhoto) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activePhoto]);

  return (
    <>
      {/* Cards do mesmo tamanho em zigue-zague: colunas pares descem, ímpares sobem */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 items-start gap-4 pb-6 sm:grid-cols-2 sm:pb-24 lg:grid-cols-4 lg:gap-5"
      >
        {SITE.works.map((photo, index) => {
          const path = `public${photo.src || `/images/trabalhos/${photo.id}.jpg`}`;

          return (
            <div
              key={photo.id}
              data-case-lane
              className={index % 2 === 1 ? "sm:mt-24" : ""}
            >
              <button
                type="button"
                data-case-card
                onClick={() => setActivePhoto(photo)}
                aria-label={`Abrir foto: ${photo.caption}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/10 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
              >
                {photo.src ? (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <ImagePlaceholder title="Foto do serviço" path={path} />
                )}

                <span className="absolute left-8 top-8 font-display text-xs tracking-[0.18em] text-white/50">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#060914]/90 to-transparent px-5 pb-5 pt-16">
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#ff9638]">
                      {photo.category}
                    </span>
                    <span className="mt-1 block font-display text-lg leading-tight text-white">
                      {photo.caption}
                    </span>
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/30 text-white transition group-hover:bg-white group-hover:text-[#080b1d]">
                    ↗
                  </span>
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-[80] grid place-items-center bg-[#03050d]/90 p-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActivePhoto(null);
          }}
        >
          <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#0c1124]">
            <div className="relative aspect-[4/3] max-h-[78svh]">
              {activePhoto.src ? (
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              ) : (
                <ImagePlaceholder
                  title={activePhoto.caption}
                  path={`public/images/trabalhos/${activePhoto.id}.jpg`}
                />
              )}
            </div>
            <div className="flex items-center justify-between p-4">
              <p className="font-display text-lg">{activePhoto.caption}</p>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/70 hover:bg-white/10"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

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
            <p className="text-xs uppercase tracking-[0.22em] text-brand-orange">Trabalhos</p>
            <h2 id="work-title" className="mt-4 font-display text-5xl tracking-[-0.06em] sm:text-6xl">
              Serviço de verdade.
              <br />
              <span className="text-ink/45">Resultado visível.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-ink/55" data-reveal>
            A galeria está pronta para receber fotos dos serviços. Os espaços
            marcados abaixo são apenas placeholders.
          </p>
        </div>

        <WorkGallery />

        <div className="mt-24 border-t border-ink/10 pt-20 sm:mt-32 sm:pt-24">
          <BeforeAfter />
        </div>
      </div>
    </section>
  );
}
