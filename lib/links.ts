import { contact } from "@/content/site";

export function whatsappUrl(message: string = contact.whatsappMessage) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent("Enquiry from the StemVerse website")}`;
