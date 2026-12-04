import { WHATSAPP_NUMBER } from "../config";

/** https://wa.me/NUMBER?text=MESSAGE with the message URL-encoded. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
