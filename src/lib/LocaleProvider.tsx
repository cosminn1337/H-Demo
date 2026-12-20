"use client";

import { useMemo, useSyncExternalStore, type ReactNode } from "react";
import { LOCALE_CHANGE_EVENT, LOCALE_STORAGE_KEY, LocaleContext, type Locale } from "@/lib/locale-context";

function getStoredLocale(): Locale {
  return window.localStorage.getItem(LOCALE_STORAGE_KEY) === "en" ? "en" : "ro";
}

function subscribeToLocaleChanges(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCALE_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCALE_CHANGE_EVENT, onChange);
  };
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribeToLocaleChanges, getStoredLocale, (): Locale => "ro");

  const setLocale = (nextLocale: Locale) => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    document.documentElement.lang = nextLocale;
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  };

  const value = useMemo(() => ({ locale, setLocale }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
