import { Fragment } from "react";

const tones = [
  "bg-sun text-navy",
  "bg-white text-brand",
  "bg-brand-tint text-navy",
  "bg-sun-tint text-navy",
];

/**
 * Renders text where [[words in double brackets]] get a marker-style highlight,
 * like the highlighted phrases in the design. `tone` picks the highlight colour.
 */
export function Highlight({ text, tone = 0 }: { text: string; tone?: number }) {
  const parts = text.split(/\[\[(.+?)\]\]/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className={`rounded px-1 py-0.5 box-decoration-clone ${tones[tone % tones.length]}`}>
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
