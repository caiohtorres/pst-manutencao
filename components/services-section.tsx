"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE, type Service } from "@/src/data/site";
import { createWhatsAppLink } from "@/lib/contact";
import { gearPath } from "@/lib/gear-path";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const D = { className: "draw-path", pathLength: 1 } as const;

function ApplianceIllustration({ kind }: { kind: Service["icon"] }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="size-16 overflow-visible text-brand-orange">
      {kind === "fridge" ? (
        <>
          <rect {...D} x="26" y="12" width="48" height="76" rx="7" fill="none" stroke="currentColor" strokeWidth="3" />
          <path {...D} d="M27 51h46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <g className="origin-[65px_51px] transition-transform duration-500 group-hover:-translate-x-1">
            <path {...D} d="M65 27v13M65 60v16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </g>
        </>
      ) : kind === "microwave" ? (
        <>
          <rect {...D} x="12" y="26" width="76" height="48" rx="7" fill="none" stroke="currentColor" strokeWidth="3" />
          <rect {...D} x="20" y="34" width="47" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
          <g className="origin-[43.5px_50px] transition-transform duration-700 group-hover:rotate-180">
            <path {...D} d="M33 58h21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </g>
          <circle cx="77" cy="40" r="2.5" fill="currentColor" />
          <circle cx="77" cy="51" r="2.5" fill="currentColor" />
          <circle cx="77" cy="62" r="2.5" fill="currentColor" />
        </>
      ) : kind === "water" ? (
        <>
          <path {...D} d="M50 12c-10 16-22 28-22 43a22 22 0 0 0 44 0c0-15-12-27-22-43Z" fill="none" stroke="currentColor" strokeWidth="3" />
          <path {...D} d="M41 60a10 10 0 0 0 10 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : kind === "sparkle" ? (
        <>
          <g className="origin-[48px_45px] transition-transform duration-700 group-hover:rotate-90">
            <path {...D} d="M48 12 54 38 80 45 54 52 48 78 41 52 16 45 41 38 48 12Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          </g>
          <path {...D} d="m75 65 3 11 11 3-11 3-3 11-3-11-11-3 11-3 3-11Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <rect {...D} x="25" y="11" width="50" height="78" rx="9" fill="none" stroke="currentColor" strokeWidth="3" />
          {/* Tambor: gira no hover, como a lavadora em funcionamento */}
          <g className="origin-[50px_53px] transition-transform duration-1000 ease-out group-hover:rotate-[360deg]">
            <circle {...D} cx="50" cy="53" r="17" fill="none" stroke="currentColor" strokeWidth="3" />
            <path {...D} d="M50 41v6M50 59v6M38 53h6M56 53h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </g>
          <path {...D} d="M34 23h3M43 23h3M52 23h3M61 23h3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path {...D} d="M38 82h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function ServiceCard({
  service,
  index,
  onSelect,
}: {
  service: Service;
  index: number;
  onSelect: (service: Service) => void;
}) {
  function followPointer(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    card.style.setProperty("--glow-x", `${x}px`);
    card.style.setProperty("--glow-y", `${y}px`);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Inclinação 3D seguindo o mouse, como a engrenagem do topo
    gsap.to(card, {
      rotationY: (x / bounds.width - 0.5) * 14,
      rotationX: (0.5 - y / bounds.height) * 12,
      y: -8,
      transformPerspective: 900,
      duration: 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
  }

  function resetTilt(event: PointerEvent<HTMLButtonElement>) {
    gsap.to(event.currentTarget, {
      rotationX: 0,
      rotationY: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.6)",
      overwrite: "auto",
    });
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(service)}
      onPointerMove={followPointer}
      onPointerLeave={resetTilt}
      data-service-card
      className="service-card group relative flex h-[410px] w-[min(80vw,340px)] shrink-0 flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-surface-2 p-7 text-left transition-[border-color,box-shadow] duration-300 [transform-style:preserve-3d] hover:border-brand-orange/50 hover:shadow-2xl hover:shadow-brand-orange/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange md:h-[430px] md:p-8"
      aria-label={`Ver serviços para ${service.title}`}
    >
      <span className="absolute right-6 top-6 font-display text-xs tracking-[0.18em] text-ink/30">
        0{index + 1}
      </span>
      <span className="grid size-24 place-items-center rounded-3xl border border-brand-orange/20 bg-brand-orange/[0.07] transition duration-300 group-hover:scale-105 group-hover:border-brand-orange/50 group-hover:bg-brand-orange/[0.12]">
        <ApplianceIllustration kind={service.icon} />
      </span>

      <span className="mt-8 font-display text-[1.7rem] font-medium leading-tight tracking-[-0.04em] text-ink">
        {service.title}
      </span>
      <span className="mt-3 text-sm leading-6 text-ink/55">
        {service.description}
      </span>

      <span className="mt-5 flex flex-wrap gap-2">
        {service.items.slice(0, 2).map((item) => (
          <span
            key={item}
            className="rounded-full border border-ink/10 px-3 py-1.5 text-[10px] text-ink/55"
          >
            {item.split(" ").slice(0, 3).join(" ")}
          </span>
        ))}
      </span>

      <span className="mt-auto flex items-center justify-between border-t border-ink/10 pt-5 text-xs text-ink/60">
        Ver detalhes
        <span className="grid size-9 place-items-center rounded-full border border-brand-orange/30 text-brand-orange transition group-hover:bg-brand-orange group-hover:text-[#11111a]">
          ↗
        </span>
      </span>
    </button>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const driveGearRef = useRef<SVGSVGElement>(null);
  const [selected, setSelected] = useState<Service | null>(null);
  const [selectedTask, setSelectedTask] = useState("");

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      const scroller = scrollerRef.current;
      const gear = driveGearRef.current;
      if (!section || !track || !scroller || !gear) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        // Ícones se desenham quando a seção aparece
        const paths = section.querySelectorAll<SVGElement>(".draw-path");
        gsap.fromTo(
          paths,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: "power2.inOut",
            stagger: 0.03,
            scrollTrigger: { trigger: section, start: "top 65%", once: true },
          },
        );

        // Cards entram em sequência, girando levemente no eixo Y
        gsap.from(section.querySelectorAll("[data-service-card]"), {
          autoAlpha: 0,
          x: 80,
          rotationY: -18,
          transformPerspective: 900,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "opacity,visibility",
          scrollTrigger: { trigger: section, start: "top 70%", once: true },
        });
      });

      // Desktop: a rolagem vertical empurra os cards para o lado e a engrenagem "puxa" a esteira
      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const distance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth + 80);

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
          timeline
            .to(track, { x: () => -distance(), ease: "none" }, 0)
            .to(gear, { rotation: -540, ease: "none", transformOrigin: "50% 50%" }, 0);

          return () => timeline.kill();
        },
      );

      // Celular/tablet: deslizar a esteira com o dedo gira a engrenagem
      media.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const rotate = gsap.quickTo(gear, "rotation", { duration: 0.4, ease: "power3" });
          const onScroll = () => rotate(scroller.scrollLeft * -0.6);
          scroller.addEventListener("scroll", onScroll, { passive: true });
          return () => scroller.removeEventListener("scroll", onScroll);
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  function openDetails(service: Service) {
    setSelected(service);
    setSelectedTask(service.items[0] ?? "Avaliação do aparelho");
  }

  function requestQuote() {
    if (!selected) return;
    window.dispatchEvent(
      new CustomEvent("service:select", { detail: selected.id }),
    );
    setSelected(null);
  }

  const whatsappLink = selected
    ? createWhatsAppLink(
        `Olá, Pablo! Gostaria de um orçamento para ${selected.title}: ${selectedTask}.`,
      )
    : "#orcamento";

  return (
    <>
      <section
        ref={sectionRef}
        id="servicos"
        aria-labelledby="services-title"
        className="relative overflow-hidden bg-surface-1 py-24 text-ink sm:py-28 lg:min-h-[100svh] lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:mb-12 lg:flex-row lg:items-end">
            <div data-reveal>
              <p className="mb-4 text-xs uppercase tracking-[0.24em] text-brand-orange">
                Cuidado para cada aparelho
              </p>
              <h2
                id="services-title"
                className="max-w-3xl font-display text-5xl leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-7xl"
              >
                Conserto que devolve
                <br className="hidden sm:block" /> a rotina.
              </h2>
            </div>
            <div className="flex items-end gap-6" data-reveal>
              <p className="max-w-sm text-sm leading-6 text-ink/55">
                Escolha o aparelho para ver os serviços e conversar com o Pablo
                sobre o seu caso.
              </p>
              <svg
                ref={driveGearRef}
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="size-16 shrink-0 text-brand-orange sm:size-20"
              >
                <path d={gearPath(14, 48, 39, 14)} fillRule="evenodd" fill="currentColor" />
                <circle cx="50" cy="50" r="6" style={{ fill: "var(--surface-1)" }} />
              </svg>
            </div>
          </div>
        </div>

        <div ref={scrollerRef} className="overflow-x-auto overscroll-x-contain pb-4 [scrollbar-width:thin] [scrollbar-color:rgba(230,120,23,.5)_transparent] lg:overflow-visible">
          <div ref={trackRef} className="flex w-max gap-4 px-6 py-3 sm:px-10 lg:px-14">
            {SITE.services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                onSelect={openDetails}
              />
            ))}
          </div>
        </div>

        <div className="mx-auto mt-7 flex max-w-7xl items-center justify-between px-6 text-[10px] uppercase tracking-[0.2em] text-ink/35 sm:px-10 lg:px-14">
          <span className="lg:hidden">Deslize para explorar</span>
          <span className="hidden lg:block">Role para percorrer os serviços →</span>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-[#050713]/80 p-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-dialog-title"
            className="max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-ink/10 bg-surface-2 p-6 shadow-2xl shadow-black/50 sm:p-9"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-brand-orange">
                  Serviços PST
                </p>
                <h3
                  id="service-dialog-title"
                  className="mt-3 font-display text-3xl tracking-[-0.04em]"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar detalhes do serviço"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 text-xl text-ink/75 hover:bg-ink/10"
              >
                ×
              </button>
            </div>

            <p className="mt-4 text-sm leading-6 text-ink/60">
              {selected.description}
            </p>
            <p className="mb-3 mt-7 text-xs uppercase tracking-[0.18em] text-ink/45">
              Selecione o que está acontecendo
            </p>
            <div className="space-y-2">
              {selected.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelectedTask(item)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                    selectedTask === item
                      ? "border-brand-orange/50 bg-brand-orange/10 text-ink"
                      : "border-ink/10 text-ink/65 hover:border-ink/25"
                  }`}
                >
                  <span className="size-1.5 rounded-full bg-brand-orange" />
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                onClick={requestQuote}
                className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-brand-orange px-5 text-sm font-semibold text-[#11111a] hover:bg-[#ff9638]"
              >
                Pedir orçamento deste serviço
              </a>
              <button
                type="button"
                onClick={requestQuote}
                className="min-h-12 rounded-full border border-ink/15 px-5 text-sm text-ink/75 hover:bg-ink/[0.05]"
              >
                Preencher formulário
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
