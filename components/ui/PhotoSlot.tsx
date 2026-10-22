type PhotoSlotProps = {
  src: string;
  alt: string;
  /** Width / height of the slot; images are cropped to fit. */
  aspect?: string;
  className?: string;
  priority?: boolean;
};

/**
 * A fixed-ratio image slot. It currently shows a WebP illustration; to use a real
 * photo from the pilot, save it as WebP in /public/images with the same file name
 * (or change the path in content/site.ts). Lazy-loaded unless `priority` is set.
 *
 * A plain <img> is used because the site is a static export (next/image needs a
 * server or custom loader to optimise images); the WebP files are already sized.
 */
export function PhotoSlot({ src, alt, aspect = "4 / 3", className = "", priority = false }: PhotoSlotProps) {
  return (
    <div className={`overflow-hidden bg-brand-tint ${className}`} style={{ aspectRatio: aspect }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={800}
        height={600}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
