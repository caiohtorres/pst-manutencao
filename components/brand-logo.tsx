import { LOGO_FULL, LOGO_HEADER, LOGO_SYMBOL } from "@/lib/brand-logo-paths";

const LOGOS = { full: LOGO_FULL, header: LOGO_HEADER, symbol: LOGO_SYMBOL } as const;

const TONES = {
  main: "var(--logo-main)",
  contrast: "var(--logo-contrast)",
  orange: "#E67817",
} as const;

type BrandLogoProps = {
  /**
   * full: proporção original (use grande, ex.: rodapé).
   * header: faixa mais grossa para continuar legível em alturas pequenas.
   * symbol: só a engrenagem com PST.
   */
  variant?: keyof typeof LOGOS;
  className?: string;
  /** Texto alternativo. Passe "" quando o link em volta já tiver aria-label. */
  title?: string;
};

/** Logo da PST. As cores trocam sozinhas entre tema claro (azul) e escuro (branco). */
export default function BrandLogo({
  variant = "full",
  className = "",
  title = "PST Manutenção",
}: BrandLogoProps) {
  const logo = LOGOS[variant];
  const decorative = title === "";

  return (
    <svg
      viewBox={logo.viewBox}
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      {logo.paths.map((path, index) => (
        <path
          key={index}
          d={path.d}
          fillRule={path.rule}
          style={{ fill: TONES[path.tone] }}
        />
      ))}
    </svg>
  );
}
