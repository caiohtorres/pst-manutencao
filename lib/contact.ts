import { SITE } from "@/src/data/site";

export const WHATSAPP_NUMBER = SITE.contact.whatsappNumber;

export function createWhatsAppLink(message: string) {
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
