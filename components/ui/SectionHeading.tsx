import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Small spaced uppercase label above a heading. */
export function Eyebrow({ children, tone = "light", className = "" }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={`text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${tone === "dark" ? "text-sun" : "text-brand"} ${className}`}>
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

/** Eyebrow, display heading and an optional short intro. */
export function SectionHeading({ eyebrow, title, intro, id, align = "left", tone = "light", className = "" }: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={`mt-4 text-[1.85rem] leading-[1.08] sm:text-4xl lg:text-[2.75rem] ${dark ? "text-white" : "text-navy"}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 max-w-xl text-base leading-relaxed ${centered ? "mx-auto" : ""} ${dark ? "text-white/70" : "text-body"}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
