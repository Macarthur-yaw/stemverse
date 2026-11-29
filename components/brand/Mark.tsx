import { useId } from "react";

/**
 * The StemVerse mark: red coding brackets "< >" on a sharp light-grey square
 * (#EFEFEF, so it stays visible on the white header).
 * Same geometry as app/icon.svg.
 */
export const MARK_BRACKETS =
  "M17.5 13.5 7 24l10.5 10.5 2.6-2.6L12.2 24l7.9-7.9zM30.5 13.5 41 24 30.5 34.5l-2.6-2.6 7.9-7.9-7.9-7.9z";

export function Mark({ className = "", title }: { className?: string; title?: string }) {
  const clip = useId();
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <clipPath id={clip}>
          <rect width="48" height="48" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="48" height="48" fill="#EFEFEF" />
      </g>
      <g>
        <path d={MARK_BRACKETS} fill="#C21D36" stroke="#C21D36" strokeWidth="1" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
