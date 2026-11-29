import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

const tones = {
  tint: "bg-paper",
  white: "bg-white",
  night: "bg-night text-white",
};

/** Standard page section with vertical rhythm and a background tone. */
export function Section({
  id,
  labelledBy,
  tone = "tint",
  bordered = false,
  className = "",
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: keyof typeof tones;
  /** Thin top border, to separate two sections of the same tone. */
  bordered?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative py-20 sm:py-28 ${tones[tone]} ${bordered ? "border-t border-line" : ""} ${className}`}
    >
      <Container className="relative">{children}</Container>
    </section>
  );
}
