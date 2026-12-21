"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/lib/useLocale";

interface LocalizedTextProps {
  ro: ReactNode;
  en: ReactNode;
}

/**
 * Alege varianta RO sau EN în funcție de limba curentă.
 * Folosește-l doar la nivelul frunzelor, ca restul paginii să rămână Server Component.
 */
export function LocalizedText({ ro, en }: LocalizedTextProps) {
  const { locale } = useLocale();
  return <>{locale === "en" ? en : ro}</>;
}
