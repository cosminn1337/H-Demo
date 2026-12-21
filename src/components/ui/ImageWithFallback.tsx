"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale } from "@/lib/useLocale";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  /** Text alternativ pentru limba engleză (opțional). */
  altEn?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ImageWithFallback({
  src,
  alt,
  altEn,
  className = "",
  priority = false,
  sizes = "100vw",
}: ImageWithFallbackProps) {
  const { locale } = useLocale();
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <Image
        src={hasError ? "/heritage-placeholder.svg" : src}
        alt={altEn && locale === "en" ? altEn : alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
