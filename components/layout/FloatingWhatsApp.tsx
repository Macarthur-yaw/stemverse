import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { whatsappUrl } from "@/lib/links";

/** Small floating WhatsApp button, bottom-right. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with StemVerse on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex size-12 items-center justify-center rounded-none bg-[#25D366] text-white shadow-[0_8px_24px_-8px_rgb(16_24_40/0.45)] transition-transform duration-200 hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
