import Image from "next/image";

type BrandLogoProps = {
  variant?: "full" | "header" | "symbol";
  className?: string;
  /** Texto alternativo. Passe "" quando o link em volta já tiver aria-label. */
  title?: string;
};

/** Alterna as variantes azul e branca da logo conforme o tema da página. */
export default function BrandLogo({
  className = "",
  title = "PST Manutenção",
}: BrandLogoProps) {
  const alt = title || "PST Manutenção";

  return (
    <span className={`brand-logo relative inline-block shrink-0 ${className}`}>
      <Image
        src="/images/pst-logo.png"
        alt={alt}
        fill
        sizes="240px"
        className="brand-logo-light object-contain"
        priority
      />
      <Image
        src="/images/pst-logo-dark.png"
        alt={alt}
        fill
        sizes="240px"
        className="brand-logo-dark object-contain"
        priority
      />
    </span>
  );
}
