import type { Metadata } from "next";

interface CopyPair {
  title: string;
  description: string;
}

export function buildPageMetadata(
  locale: string,
  path: string,
  ro: CopyPair,
  en: CopyPair
): Metadata {
  const isEn = locale === "en";
  const copy = isEn ? en : ro;
  const normalized = path.startsWith("/") ? path : `/${path}`;

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: `/${isEn ? "en" : "ro"}${normalized}`,
      languages: {
        ro: `/ro${normalized}`,
        en: `/en${normalized}`,
      },
    },
    openGraph: {
      locale: isEn ? "en_US" : "ro_RO",
      type: "website",
    },
  };
}
