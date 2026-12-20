"use client";

import { createContext } from "react";

export type Locale = "ro" | "en";

export interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const LOCALE_STORAGE_KEY = "hanu-berarilor-locale";
export const LOCALE_CHANGE_EVENT = "hanu-locale-change";

export const LocaleContext = createContext<LocaleContextValue | null>(null);
