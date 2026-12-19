"use client";

import Image from "next/image";
import { useState } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "100vw",
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <Image
        src={hasError ? "/heritage-placeholder.svg" : src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
