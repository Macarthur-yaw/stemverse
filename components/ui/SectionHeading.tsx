import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

/** Small uppercase eyebrow, a heading and the short yellow accent bar from the brand documents. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <p
        className={`text-xs font-bold uppercase tracking-[0.16em] ${dark ? "text-sun" : "text-brand"}`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 text-3xl leading-[1.1] sm:text-4xl ${dark ? "text-white" : "text-navy"}`}
      >
        {title}
      </h2>
      <span
        aria-hidden
        className={`mt-4 block h-1.5 w-12 rounded-full bg-sun ${centered ? "mx-auto" : ""}`}
      />
      {intro && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-white/80" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
