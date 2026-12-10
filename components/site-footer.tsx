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
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="hover:text-brand-orange">
            WhatsApp
          </a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-brand-orange">
            Instagram
          </a>
        </div>
      </div>
      <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-3 pt-5 text-[10px] text-ink/30 sm:flex-row">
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
          className="transition-colors hover:text-brand-orange"
        >
          Instagram
        </a>
        <span aria-hidden="true">·</span>
        <a
          href={SITE.credit.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-brand-orange"
        >
          WhatsApp
        </a>
      </div>
    </footer>
  );
}
