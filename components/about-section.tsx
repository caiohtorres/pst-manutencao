import Image from "next/image";
import { SITE } from "@/src/data/site";
import AnimatedStat from "@/components/animated-stat";
import ScrollGear from "@/components/scroll-gear";

export default function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="overflow-hidden bg-surface-1 px-6 py-24 text-ink sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-[500px]" data-reveal>
          <ScrollGear teeth={16} turns={0.75} className="absolute -left-12 -top-12 size-40 text-brand-orange/45" />
          <div className="absolute -bottom-6 -right-6 size-40 rounded-full border border-brand-blue/50" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-ink/10 bg-surface-2">
            {SITE.about.photo ? (
              <Image
                data-parallax="6"
                src={`${SITE.about.photo}?v=${SITE.about.photoVersion}`}
                alt={`Foto de ${SITE.about.name}, técnico responsável pela PST Manutenção`}
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
                style={{ objectPosition: "100% center", transform: "scale(1.3)" }}
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_50%_30%,rgba(230,120,23,.23),transparent_38%),linear-gradient(145deg,#1a2448,#0a0e20_70%)]">
                <div className="absolute inset-5 rounded-[1.5rem] border border-dashed border-ink/20" />
                <div className="relative text-center">
                  <svg viewBox="0 0 120 150" aria-hidden="true" className="mx-auto mb-5 w-32 text-brand-orange/80">
                    <circle cx="60" cy="42" r="25" fill="none" stroke="currentColor" strokeWidth="3" />
                    <path d="M17 139c2-33 18-51 43-51s41 18 43 51" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    <path d="M40 69c5 5 12 8 20 8s15-3 20-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <p className="font-display text-xl">Sua foto aqui</p>
                  <p className="mt-2 text-xs text-ink/45">Adicione em public/images/pablo.jpg</p>
                </div>
              </div>
            )}
          </div>
          <div className="absolute -bottom-5 left-5 rounded-2xl border border-ink/10 bg-surface-0/90 px-5 py-4 backdrop-blur">
            <p className="font-display text-lg">{SITE.about.name}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-brand-orange">
              Técnico responsável
            </p>
          </div>
        </div>

        <div data-reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-brand-orange">
            Sobre o técnico
          </p>
          <h2 id="about-title" className="mt-4 font-display text-5xl leading-[0.97] tracking-[-0.06em] sm:text-6xl">
            Um cuidado
            <br />
            que começa
            <br />
            na conversa.
          </h2>
          <p className="mt-7 max-w-xl text-base leading-7 text-ink/65">
            {SITE.about.intro}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-ink/50">
            {SITE.about.closing}
          </p>

          <div className="mt-8 border-l border-brand-orange/50 pl-5">
            <p className="text-xs uppercase tracking-[0.18em] text-ink/40">
              Formação e atendimento
            </p>
            <ul className="mt-4 space-y-3">
              {SITE.about.qualifications.map((qualification) => (
                <li key={qualification} className="flex gap-3 text-sm text-ink/75">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-orange" />
                  {qualification}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/10 pt-7">
            {SITE.about.stats.map((stat) => (
              <AnimatedStat key={stat.label} {...stat} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {SITE.about.trust.map((badge) => (
              <span key={badge} className="rounded-full border border-ink/10 px-3 py-2 text-[10px] text-ink/55">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
