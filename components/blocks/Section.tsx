import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

const tones = {
  white: "bg-white",
  soft: "bg-soft",
  sun: "bg-gradient-to-b from-sun-tint via-[#FFFBEF] to-white",
  navy: "bg-navy text-white",
  blue: "bg-brand text-white",
};

/** Standard page section with vertical rhythm and a background tone. */
export function Section({
  id,
  labelledBy,
  tone = "white",
  className = "",
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative overflow-hidden py-20 sm:py-24 ${tones[tone]} ${className}`}>
      <Container className="relative">{children}</Container>
    </section>
  );
}
