"use client";

import Link from "next/link";
import { LOCATIONS } from "@/data/locations";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";
import { translateCityToEnglish } from "@/data/home-translations";
import { translateAddressToEnglish } from "@/data/location-translations";

export function Footer() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  return (
    <footer className="border-t border-amber-500/20 bg-[#0E1E18] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand & OUT4FOOD */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-400/50 bg-[#1B382C] font-serif text-lg font-bold text-amber-300">
                HB
              </div>
              <div>
                <p className="font-serif text-lg font-semibold">Hanu&apos; Berarilor</p>
                <p className="text-xs text-amber-200/70">
                  {isEn ? "Gastronomic Breweries · City Grill Group" : "Berării Gastronomice · Grupul City Grill"}
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#FAF7F2]/75">
              {isEn
                ? "Traditional Romanian cuisine, freshly poured draught beer and live music evenings in four historic houses across Bucharest and Cluj-Napoca."
                : "Bucătărie tradițională românească, bere proaspătă la halbă și seri cu muzică live în patru clădiri cu istorie din București și Cluj-Napoca."}
            </p>

            <div className="rounded-xl border border-amber-400/25 bg-[#12261E] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                OUT4FOOD Cashback
              </p>
              <p className="mt-1 text-xs text-[#FAF7F2]/80">
                {isEn ? (
                  <>Loyalty tiers: <strong>Silver 8%</strong> · <strong>Gold 10%</strong> · <strong>Ambassador 12%</strong> on eligible visits.</>
                ) : (
                  <>Praguri de fidelizare: <strong>Silver 8%</strong> · <strong>Gold 10%</strong> · <strong>Ambassador 12%</strong> la vizitele eligibile.</>
                )}
              </p>
            </div>
          </div>

          {/* Locations */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
              {isEn ? "Locations & Direct Booking" : "Locații & Rezervări directe"}
            </h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {LOCATIONS.map((loc) => (
                <li
                  key={loc.id}
                  className="rounded-xl border border-white/10 bg-[#12261E]/70 p-3.5 text-xs"
                >
                  <p className="font-semibold text-[#FAF7F2]">{loc.shortName}</p>
                  <p className="text-amber-200/70">{isEn ? translateCityToEnglish(loc.city) : loc.city}</p>
                  <p className="mt-1.5 text-[#FAF7F2]/75">{isEn ? translateAddressToEnglish(loc.address) : loc.address}</p>
                  <a
                    href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                    className="mt-2 inline-block font-medium text-amber-300 hover:underline"
                  >
                    {loc.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation & Support */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
              {isEn ? "Navigation" : "Navigare"}
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/80">
              <li>
                <Link href={localePath(locale, "/restaurante")} className="hover:text-amber-300">
                  {isEn ? "Restaurants" : "Restaurante"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/meniu")} className="hover:text-amber-300">
                  {isEn ? "Menu & Pairing" : "Meniu & Pairing"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/evenimente")} className="hover:text-amber-300">
                  {isEn ? "Events & Offers" : "Evenimente & Oferte"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/promotii")} className="hover:text-amber-300">
                  {isEn ? "Promotions & Archive" : "Promoții & Arhivă"}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/rezervari")} className="hover:text-amber-300">
                  {isEn ? "Online Reservations" : "Rezervări online"}
                </Link>
              </li>
            </ul>

            <div className="border-t border-white/10 pt-3 text-xs text-[#FAF7F2]/70">
              <p>{isEn ? "Feedback / Suggestions: 0219955" : "Opinii / Sugestii: 0219955"}</p>
              <a href="mailto:office@citygrill.ro" className="text-amber-300 hover:underline">
                office@citygrill.ro
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/60 sm:flex-row">
          <p>© 2026 Hanu&apos; Berarilor · {isEn ? "City Grill Group." : "Grupul City Grill."}</p>
          <nav aria-label={isEn ? "Information and policies" : "Informații și politici"} className="flex flex-wrap justify-center gap-x-3 gap-y-1 sm:justify-end">
            <Link href={localePath(locale, "/termeni")} className="hover:text-amber-300">{isEn ? "Terms" : "Termeni"}</Link>
            <Link href={localePath(locale, "/cookies")} className="hover:text-amber-300">Cookies</Link>
            <Link href={localePath(locale, "/confidentialitate")} className="hover:text-amber-300">{isEn ? "Privacy" : "Confidențialitate"}</Link>
            <Link href={localePath(locale, "/sustenabilitate")} className="hover:text-amber-300">{isEn ? "Sustainability" : "Sustenabilitate"}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
