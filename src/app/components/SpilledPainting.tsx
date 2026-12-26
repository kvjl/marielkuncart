import Image from "next/image";
import type { ReactNode } from "react";
import type { Artwork } from "../data/artworks";

interface SpilledPaintingProps {
  art: Artwork;
  // Backgrounds that continue the painting's left and right edges.
  left: string;
  right: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  // Drawn on top of the backgrounds, behind the painting.
  children?: ReactNode;
}

/**
 * A painting whose background carries on past the canvas to the edges of the
 * page. The parent section needs overflow-hidden.
 */
export function SpilledPainting({
  art,
  left,
  right,
  sizes,
  className = "",
  imageClassName = "",
  priority,
  children,
}: SpilledPaintingProps) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute inset-y-0 right-1/2 w-screen"
        style={{ background: left }}
      />
      <div
        className="absolute inset-y-0 left-1/2 w-screen"
        style={{ background: right }}
      />
      {children}
      <Image
        src={art.src}
        alt={art.alt}
        width={art.width}
        height={art.height}
        sizes={sizes}
        priority={priority}
        className={`relative w-full h-auto ${imageClassName}`}
      />
    </div>
  );
}
