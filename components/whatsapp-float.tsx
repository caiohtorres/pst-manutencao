import { createWhatsAppLink } from "@/lib/contact";

export default function WhatsAppFloat() {
  const href = createWhatsAppLink(
    "Olá, Pablo! Gostaria de pedir um orçamento para um eletrodoméstico em Lavras.",
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chamar a PST Manutenção no WhatsApp"
      className="whatsapp-pulse fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-[#06210f] shadow-xl shadow-black/30 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:bottom-7 sm:right-7"
    >
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7" fill="currentColor">
        <path d="M16.02 3a12.8 12.8 0 0 0-10.9 19.5L3.4 29l6.7-1.75A12.8 12.8 0 1 0 16.02 3Zm0 23.2c-1.95 0-3.86-.52-5.53-1.51l-.4-.24-3.97 1.04 1.06-3.87-.26-.41a10.1 10.1 0 1 1 9.1 4.99Zm5.55-7.57c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.24-.24-.59-.49-.51-.68-.52h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.92 1.23 3.12.15.2 2.13 3.25 5.16 4.56.72.31 1.28.49 1.72.63.72.23 1.37.2 1.89.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
      </svg>
    </a>
  );
}
