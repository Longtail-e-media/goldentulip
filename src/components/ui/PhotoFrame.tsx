import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface PhotoFrameProps {
  /** Real photo URL, once one exists. Falsy renders a neutral placeholder block instead. */
  src?: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Drop-in replacement for next/image wherever a piece of content may not
 * have real photography yet. There is no licensed placeholder photography
 * for this project — rendering a neutral gradient block (rather than
 * borrowing imagery from an unrelated property) until real photos exist.
 */
export default function PhotoFrame({ src, alt, fill, sizes, priority, className = "" }: PhotoFrameProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-linear-to-br from-brand-cream-alt to-tulip-yellow/15 ${
          fill ? "absolute inset-0" : "w-full h-full"
        } ${className}`}
      >
        <ImageIcon className="w-8 h-8 text-tulip-yellow/50" aria-hidden="true" />
      </div>
    );
  }

  return (
    <Image src={src} alt={alt} fill={fill} sizes={sizes} priority={priority} className={className} />
  );
}
