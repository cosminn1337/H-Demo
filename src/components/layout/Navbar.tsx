"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LOCATIONS } from "@/data/locations";

export type Locale = "ro" | "en";

interface NavbarProps {
  locale?: Locale;
  onLocaleChange?: (nextLocale: Locale) => void;
}

const NAV_LINKS: Array<{ href: string; ro: string; en: string }> = [
  { href: "/", ro: "Acasă", en: "Home" },
  { href: "/restaurante", ro: "Restaurante", en: "Locations" },
  { href: "/meniu", ro: "Meniu", en: "Menu" },
  { href: "/evenimente", ro: "Evenimente", en: "Events" },
  { href: "/promotii", ro: "Promoții", en: "Offers" },
  { href: "/rezervari", ro: "Rezervări", en: "Reservations" },
];

export function Navbar({ locale = "ro", onLocaleChange }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  const toggleLocale = (next: Locale) => {
    if (onLocaleChange) {
      onLocaleChange(next);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-amber-500/20 bg-[#10231B]/96 text-[#FAF7F2] shadow-[0_8px_30px_rgba(8,20,14,0.12)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3.5 sm:px-7 lg:px-10">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-400/60 bg-[#1B382C] font-serif text-lg font-bold tracking-wider text-amber-300 shadow-inner">
            1914
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-base font-semibold tracking-wide text-[#FAF7F2] group-hover:text-amber-300 transition-colors">
              Hanu&apos; Berarilor
            </span>
            <span className="block text-[11px] uppercase tracking-[0.16em] text-amber-200/75">
              {locale === "ro" ? "București · Cluj-Napoca" : "Bucharest · Cluj-Napoca"}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigație principală" className="hidden items-center gap-5 lg:gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-amber-300 underline decoration-amber-400/70 underline-offset-8"
                    : "text-[#FAF7F2]/85 hover:text-amber-300"
                }`}
              >
                {locale === "ro" ? item.ro : item.en}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Quick phone selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLocationsOpen((prev) => !prev)}
              className="rounded-lg border border-amber-400/35 bg-[#1B382C] px-3 py-1.5 text-xs font-medium text-amber-200 hover:border-amber-300 transition-colors"
            >
              {locale === "ro" ? "Sună o casă" : "Call a house"}
            </button>

            {locationsOpen && (
              <div
                onMouseLeave={() => setLocationsOpen(false)}
                className="absolute right-0 mt-2 w-72 rounded-xl border border-amber-400/25 bg-[#12261E] p-2 shadow-2xl"
              >
                {LOCATIONS.map((loc) => (
                  <a
                    key={loc.id}
                    href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-xs hover:bg-[#1B382C]"
                  >
                    <div>
                      <p className="font-semibold text-[#FAF7F2]">{loc.shortName}</p>
                      <p className="text-[11px] text-amber-200/70">{loc.city}</p>
                    </div>
                    <span className="font-medium text-amber-300">{loc.phone}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Single RO/EN switcher */}
          <div
            role="group"
            aria-label="Limbă"
            className="flex items-center rounded-lg border border-amber-400/30 bg-[#0C1A14] p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => toggleLocale("ro")}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                locale === "ro" ? "bg-amber-500 text-[#12261E]" : "text-[#FAF7F2]/75 hover:text-white"
              }`}
            >
              RO
            </button>
            <button
              type="button"
              onClick={() => toggleLocale("en")}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                locale === "en" ? "bg-amber-500 text-[#12261E]" : "text-[#FAF7F2]/75 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/rezervari"
            className="rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#12261E] shadow transition hover:-translate-y-0.5 hover:bg-amber-400"
          >
            {locale === "ro" ? "Rezervă" : "Book Table"}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label="Deschide meniul"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg border border-amber-400/35 px-3 py-1.5 text-xs font-medium text-amber-200 md:hidden"
        >
          {mobileOpen ? "Închide" : "Meniu"}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-amber-500/20 bg-[#0E1E18] px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-2.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#FAF7F2] hover:bg-[#1B382C]"
              >
                {locale === "ro" ? item.ro : item.en}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-amber-500/15 pt-3">
              <div className="flex gap-1 rounded-lg bg-[#12261E] p-1 text-xs">
                <button
                  type="button"
                  onClick={() => toggleLocale("ro")}
                  className={`rounded px-2.5 py-1 ${
                    locale === "ro" ? "bg-amber-500 font-semibold text-[#12261E]" : "text-white/75"
                  }`}
                >
                  RO
                </button>
                <button
                  type="button"
                  onClick={() => toggleLocale("en")}
                  className={`rounded px-2.5 py-1 ${
                    locale === "en" ? "bg-amber-500 font-semibold text-[#12261E]" : "text-white/75"
                  }`}
                >
                  EN
                </button>
              </div>
              <Link
                href="/rezervari"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-[#12261E]"
              >
                {locale === "ro" ? "Rezervă o masă" : "Reserve a table"}
              </Link>
            </div>
          </div>
        </div>
      )}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#12261E]/10 bg-[#FAF7F2]/95 p-3 shadow-[0_-8px_30px_rgba(18,38,30,0.12)] backdrop-blur md:hidden">
        <Link href="/meniu" className="rounded-full border border-[#12261E]/20 px-4 py-3 text-center text-xs font-semibold text-[#12261E]">Vezi meniul</Link>
        <Link href="/rezervari" className="rounded-full bg-amber-500 px-4 py-3 text-center text-xs font-bold text-[#12261E]">Rezervă o masă</Link>
      </div>
    </header>
  );
}
