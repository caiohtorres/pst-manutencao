"use client";

import { applyTheme } from "@/lib/theme";
import { useTheme } from "@/lib/use-theme";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={() => applyTheme(isLight ? "dark" : "light")}
      aria-label={isLight ? "Mudar para o tema escuro" : "Mudar para o tema claro"}
      title={isLight ? "Tema escuro" : "Tema claro"}
      className={`group relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-ink/15 text-ink transition-colors hover:border-brand-orange/60 hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange ${className}`}
    >
      {/* Sol */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`absolute size-[18px] transition-all duration-500 ${
          isLight ? "translate-y-6 rotate-90 opacity-0" : "translate-y-0 rotate-0 opacity-100"
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
      {/* Lua */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`absolute size-[18px] transition-all duration-500 ${
          isLight ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-6 -rotate-90 opacity-0"
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
