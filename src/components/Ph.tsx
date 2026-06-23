import Image from "next/image";
import type { ReactNode } from "react";
import { imageExists, imageUrl } from "@/lib/images";

export type Ratio = "16x9" | "3x2" | "4x3" | "1x1" | "2x3";

export interface PhProps {
  src: string;
  alt: string;
  ratio?: Ratio;
  sizes?: string;
  priority?: boolean;
  className?: string;
  children?: ReactNode;
  label?: string;
}

// Placeholder-aware image. Renders next/image when the real asset exists under
// /public/images; otherwise a labelled box showing the expected filename. The
// wrapper reserves aspect-ratio either way, so there is zero layout shift.
export function Ph({
  src,
  alt,
  ratio = "2x3",
  sizes = "(max-width: 680px) 100vw, (max-width: 980px) 50vw, 33vw",
  priority = false,
  className,
  children,
  label,
}: PhProps) {
  const exists = imageExists(src);
  return (
    <figure
      className={`ph${exists ? " has-img" : ""}${className ? ` ${className}` : ""}`}
      data-ratio={ratio}
      data-label={exists ? undefined : label ?? src}
    >
      {exists ? (
        <Image src={imageUrl(src)} alt={alt} fill sizes={sizes} priority={priority} />
      ) : (
        <span className="sr-only">{alt || label || src}</span>
      )}
      {children}
    </figure>
  );
}
