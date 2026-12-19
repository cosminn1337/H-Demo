"use client";

import { createContext, createElement, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type Locale = "ro" | "en";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const LOCALE_STORAGE_KEY = "hanu-berarilor-locale";
const LOCALE_CHANGE_EVENT = "hanu-locale-change";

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
  return createElement(LocaleContext.Provider, { value }, children);
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale trebuie folosit în interiorul LocaleProvider.");
  return context;
}

export const NAV_COPY = {
  ro: {
    home: "Acasă", locations: "Restaurante", menu: "Meniu", events: "Evenimente", offers: "Promoții", reservations: "Rezervări",
    callHouse: "Sună o casă", reserve: "Rezervă", reserveTable: "Rezervă o masă", openMenu: "Deschide meniul", closeMenu: "Închide meniul",
    mobileMenu: "Meniu", seeMenu: "Vezi meniul", language: "Limbă",
  },
  en: {
    home: "Home", locations: "Restaurants", menu: "Menu", events: "Events", offers: "Offers", reservations: "Reservations",
    callHouse: "Call a house", reserve: "Book", reserveTable: "Book a table", openMenu: "Open menu", closeMenu: "Close menu",
    mobileMenu: "Menu", seeMenu: "View menu", language: "Language",
  },
} as const;
