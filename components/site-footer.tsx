import { SITE } from "@/src/data/site";
import { createWhatsAppLink } from "@/lib/contact";
import ScrollGear from "@/components/scroll-gear";
import BrandLogo from "@/components/brand-logo";

export default function SiteFooter() {
  const whatsappLink = createWhatsAppLink(
    "Olá, Pablo! Gostaria de falar com a PST Manutenção.",
  );

  return (
    <footer className="relative overflow-hidden bg-surface-footer px-6 pb-8 pt-12 text-ink sm:px-10 lg:px-14">
      <ScrollGear teeth={20} turns={0.35} variant="solid" className="absolute -right-24 -top-16 size-80 text-brand-orange/[0.08]" />
      <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 border-b border-ink/10 pb-9 sm:flex-row sm:items-end">
        <div>
          <BrandLogo variant="full" title="PST Manutenção" className="h-24 w-48 sm:h-28 sm:w-56" />
          <p className="mt-4 text-xs text-ink/45">Manutenção e refrigeração · Lavras, MG</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-ink/55">
          <a href={`tel:${SITE.contact.phoneE164}`} className="hover:text-brand-orange">
            {SITE.contact.phoneDisplay}
          </a>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="hover:text-brand-orange">
            WhatsApp
          </a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-brand-orange">
            Instagram
          </a>
        </div>
      </div>
      <nav
        aria-label="Serviços em Lavras"
        className="relative mx-auto max-w-7xl border-b border-ink/10 py-6 text-xs text-ink/45"
      >
        <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-ink/60">
          Serviços em Lavras, MG
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {SITE.services.map((service) => (
            <li key={service.id}>
              <a href="#servicos" className="hover:text-brand-orange">
                {service.id === "higienizacao"
                  ? service.title
                  : `Conserto de ${service.title.toLowerCase()}`}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-3 pt-5 text-[10px] text-ink/60 sm:flex-row">
        <span>© PST Manutenção e Refrigeração</span>
        <span>Atendimento direto com Pablo Torres</span>
      </div>
      <div className="relative mx-auto mt-4 flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-ink/20">
        <span>
          Feito por{" "}
          <a
            href={SITE.credit.site}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-brand-orange"
          >
            {SITE.credit.name}
          </a>
        </span>
        <span aria-hidden="true">·</span>
        <a
          href={SITE.credit.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label={`Instagram da ${SITE.credit.name}`}
          className="transition-colors hover:text-brand-orange"
        >
          Instagram
        </a>
        <span aria-hidden="true">·</span>
        <a
          href={SITE.credit.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp da ${SITE.credit.name}`}
          className="transition-colors hover:text-brand-orange"
        >
          WhatsApp
        </a>
      </div>
    </footer>
  );
}
