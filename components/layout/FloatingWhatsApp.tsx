import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { whatsappUrl } from "@/lib/links";

/** Floating WhatsApp button, bottom-right, with a pre-filled "book a pilot" message. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with StemVerse on WhatsApp"
      className="group fixed bottom-4 right-4 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgb(37_211_102/0.7)] transition duration-300 ease-out-soft hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <span aria-hidden className="absolute inset-0 animate-ping-soft rounded-full bg-[#25D366]" style={{ animationDuration: "3s" }} />
      <WhatsAppIcon className="relative size-7" />
    </a>
  );
}
