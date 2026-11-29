import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found | StemVerse",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70dvh] flex-col items-center justify-center bg-paper px-5 pb-16 pt-36 text-center">
      <p className="font-display text-7xl font-semibold tracking-[-0.04em] text-navy sm:text-8xl">404</p>
      <h1 className="mt-4 text-2xl sm:text-3xl">We couldn&apos;t find that page.</h1>
      <p className="mt-3 max-w-md text-body">It may have moved. Head back home, or get in touch and we&apos;ll help.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={buttonClasses("primary", "lg", "", { arrow: false })}>
          <ArrowLeft className="size-4" aria-hidden />
          Back to home
        </Link>
        <Link href="/contact" className={buttonClasses("outline", "lg")}>
          Contact us
        </Link>
      </div>
    </section>
  );
}
