export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "pst-theme";

/**
 * Roda no <head> antes da página aparecer:
 * - aplica o tema salvo (padrão: escuro, a cara da marca) sem piscar;
 * - marca o hero para esperar a animação de entrada (com saída de segurança em 4s).
 */
export const themeInitScript = `(function(){
  var d=document.documentElement,t="dark";
  try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");if(s==="light"||s==="dark")t=s;}catch(e){}
  d.setAttribute("data-theme",t);d.style.colorScheme=t;
  try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    d.classList.add("intro-pending");
    setTimeout(function(){d.classList.remove("intro-pending")},4000);
  }}catch(e){}
})();`;

export function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // navegação privada: o tema vale só para esta visita
  }
  window.setTimeout(() => root.classList.remove("theme-transition"), 500);
}
