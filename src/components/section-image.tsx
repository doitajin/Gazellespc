import type React from "react";
import Image from "next/image";

interface SectionImageProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  alt: string;
  className?: string;
  sizes?: string;
}

/**
 * Static image surface that fills its container.
 *
 * This is the plain successor to the old `RippleImage`, kept prop-compatible
 * (`imageUrl` / `alt` / `data-ai-hint`) because the legacy bespoke industry and
 * service layouts still reference that shape. Those layouts are unreachable at
 * runtime — every slug renders through the shared templates — but they are
 * still type-checked, so they need a component with the same contract.
 *
 * The wrapper is `relative` on purpose: `next/image` with `fill` positions
 * against the nearest positioned ancestor, and the call sites only guarantee an
 * `aspect-[4/3]` box, not a positioned one.
 */
const SectionImage: React.FC<SectionImageProps> = ({
  imageUrl,
  alt,
  className,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  ...props
}) => (
  <div className={`relative h-full w-full ${className || ""}`} {...props}>
    <Image src={imageUrl} alt={alt} fill sizes={sizes} className="object-cover" />
  </div>
);

export default SectionImage;
