"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCATIONS } from "@/data/locations";
import { NAV_COPY } from "@/lib/nav-copy";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";
import { translateCityToEnglish } from "@/data/home-translations";

const NAV_LINKS = [
  { href: "/", key: "home" },
  { href: "/restaurante", key: "locations" },
  { href: "/meniu", key: "menu" },
  { href: "/evenimente", key: "events" },
  { href: "/promotii", key: "offers" },
  { href: "/rezervari", key: "reservations" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const copy = NAV_COPY[locale];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const callMenuRef = useRef<HTMLDivElement>(null);
  const callButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!locationsOpen) return;
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !callMenuRef.current?.contains(event.target)) setLocationsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLocationsOpen(false);
        callButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [locationsOpen]);

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-amber-500/20 bg-[#10231B]/96 text-[#FAF7F2] shadow-[0_8px_30px_rgba(8,20,14,0.12)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3.5 sm:px-7 lg:px-10">
        {/* Brand */}
        <Link href={localePath(locale, "/")} className="flex items-center gap-3 group">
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
        <nav aria-label={locale === "en" ? "Main navigation" : "Navigație principală"} className="hidden items-center gap-5 lg:gap-7 xl:flex">
          {NAV_LINKS.map((item) => {
            const targetHref = localePath(locale, item.href);
            const isActive = item.href === "/"
              ? pathname === `/${locale}` || pathname === "/"
              : pathname === targetHref || pathname.startsWith(`${targetHref}/`);
            return (
              <Link
                key={item.href}
                href={targetHref}
                className={`text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-amber-300 underline decoration-amber-400/70 underline-offset-8"
                    : "text-[#FAF7F2]/85 hover:text-amber-300"
                }`}
              >
                {copy[item.key]}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 xl:flex">
          {/* Quick phone selector */}
          <div ref={callMenuRef} className="relative">
            <button
              ref={callButtonRef}
              type="button"
              aria-expanded={locationsOpen}
              aria-controls="quick-call-menu"
              onClick={() => setLocationsOpen((prev) => !prev)}
              className="rounded-lg border border-amber-400/35 bg-[#1B382C] px-3 py-1.5 text-xs font-medium text-amber-200 hover:border-amber-300 transition-colors"
            >
              {copy.callHouse}
            </button>

            {locationsOpen && (
              <div
                id="quick-call-menu"
                className="absolute right-0 mt-2 w-72 rounded-xl border border-amber-400/25 bg-[#12261E] p-2 shadow-2xl"
              >
                {LOCATIONS.map((loc) => (
                  <a
                    key={loc.id}
                    href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                    onClick={() => setLocationsOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-xs hover:bg-[#1B382C]"
                  >
                    <div>
                      <p className="font-semibold text-[#FAF7F2]">{loc.shortName}</p>
                      <p className="text-[11px] text-amber-200/70">{locale === "en" ? translateCityToEnglish(loc.city) : loc.city}</p>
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
            aria-label={copy.language}
            className="flex items-center rounded-lg border border-amber-400/30 bg-[#0C1A14] p-0.5 text-xs"
          >
            <button
              type="button"
              aria-pressed={locale === "ro"}
              onClick={() => setLocale("ro")}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                locale === "ro" ? "bg-amber-500 text-[#12261E]" : "text-[#FAF7F2]/75 hover:text-white"
              }`}
            >
              RO
            </button>
            <button
              type="button"
              aria-pressed={locale === "en"}
              onClick={() => setLocale("en")}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                locale === "en" ? "bg-amber-500 text-[#12261E]" : "text-[#FAF7F2]/75 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href={localePath(locale, "/rezervari")}
            className="rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#12261E] shadow transition hover:-translate-y-0.5 hover:bg-amber-400"
          >
            {copy.reserve}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="min-h-11 rounded-lg border border-amber-400/35 px-3 py-2 text-xs font-medium text-amber-200 xl:hidden"
        >
          {mobileOpen ? copy.closeMenu : copy.mobileMenu}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-amber-500/20 bg-[#0E1E18] px-4 py-4 xl:hidden">
          <div className="flex flex-col space-y-2.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#FAF7F2] hover:bg-[#1B382C]"
              >
                {copy[item.key]}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-amber-500/15 pt-3">
              <div className="flex gap-1 rounded-lg bg-[#12261E] p-1 text-xs">
                <button
                  type="button"
                  aria-pressed={locale === "ro"}
                  onClick={() => setLocale("ro")}
                  className={`rounded px-2.5 py-1 ${
                    locale === "ro" ? "bg-amber-500 font-semibold text-[#12261E]" : "text-white/75"
                  }`}
                >
                  RO
                </button>
                <button
                  type="button"
                  aria-pressed={locale === "en"}
                  onClick={() => setLocale("en")}
                  className={`rounded px-2.5 py-1 ${
                    locale === "en" ? "bg-amber-500 font-semibold text-[#12261E]" : "text-white/75"
                  }`}
                >
                  EN
                </button>
              </div>
              <Link
                href={localePath(locale, "/rezervari")}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-[#12261E]"
              >
                {copy.reserveTable}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
      {!pathname.startsWith("/meniu") && !pathname.startsWith("/rezervari") && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#12261E]/10 bg-[#FAF7F2]/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(18,38,30,0.12)] backdrop-blur md:hidden">
          <Link href={localePath(locale, "/meniu")} className="min-h-11 rounded-full border border-[#12261E]/20 px-4 py-3 text-center text-xs font-semibold text-[#12261E]">{copy.seeMenu}</Link>
          <Link href={localePath(locale, "/rezervari")} className="min-h-11 rounded-full bg-amber-500 px-4 py-3 text-center text-xs font-bold text-[#12261E]">{copy.reserveTable}</Link>
        </div>
      )}
    </>
  );
}
