import type { ImageSet } from "@/lib/images";

interface ResponsiveImageProps {
  image: ImageSet;
  alt: string;
  /** The rendered width, for the browser to pick a file: "180px", "(max-width: 760px) 100vw, 620px". */
  sizes: string;
  /** Above the fold: load at once with high priority. */
  priority?: boolean;
  className?: string;
}

/** An AVIF/WebP picture with every pre-built size; width and height reserve its space (no layout shift). */
export function ResponsiveImage({ image, alt, sizes, priority, className }: ResponsiveImageProps) {
  return (
    <picture>
      <source type="image/avif" srcSet={image.avif} sizes={sizes} />
      <source type="image/webp" srcSet={image.webp} sizes={sizes} />
      <img
        className={className}
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
