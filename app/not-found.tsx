import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { OrbitMotif } from "@/components/illustrations/OrbitMotif";
import { buttonClasses } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found | StemVerse",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70dvh] flex-col items-center justify-center overflow-hidden bg-navy px-4 py-20 text-center text-white">
      <OrbitMotif className="pointer-events-none absolute -right-32 -top-32 w-[460px] opacity-40" planet="#1A2F7A" />
      <p className="relative text-7xl font-black tracking-tighter text-sun sm:text-8xl">404</p>
      <h1 className="relative mt-4 text-2xl sm:text-3xl">This page has drifted out of orbit.</h1>
      <p className="relative mt-3 max-w-md text-white/75">
        The page you&apos;re looking for doesn&apos;t exist. Head back home, or get in touch and we&apos;ll help.
      </p>
      <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={buttonClasses("primary", "lg")}>
          <ArrowLeft className="size-4" aria-hidden />
          Back to home
        </Link>
        <Link href="/contact" className={buttonClasses("outline-light", "lg")}>
          <MessageCircle className="size-4" aria-hidden />
          Contact us
        </Link>
      </div>
    </section>
  );
}
