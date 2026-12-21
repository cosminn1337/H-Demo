"use client";

import Link from "next/link";
import type { RestaurantLocation } from "@/data/locations";
import { LOCATION_IMAGES } from "@/data/location-images";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";
import {
  HOME_LOCATION_TAGLINE_EN,
  translateCityToEnglish,
  translateHoursToEnglish,
} from "@/data/home-translations";
import {
  LOCATION_HIGHLIGHTS_EN,
  translateAddressToEnglish,
  translateZoneToEnglish,
} from "@/data/location-translations";

interface LocationCardProps {
  location: RestaurantLocation;
  holidaysExpanded: boolean;
  onToggleHolidays: () => void;
}

export function LocationCard({ location, holidaysExpanded, onToggleHolidays }: LocationCardProps) {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;
  const tagline = isEn
    ? HOME_LOCATION_TAGLINE_EN[location.id] ?? location.tagline
    : location.tagline;
  const city = isEn ? translateCityToEnglish(location.city) : location.city;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#12261E]/10 bg-white shadow-[0_8px_32px_rgba(18,38,30,0.06)] transition duration-300 hover:-translate-y-1 hover:border-amber-600/35 hover:shadow-[0_20px_48px_rgba(18,38,30,0.13)]">
      <div className="relative h-52 overflow-hidden bg-[#1B382C] sm:h-56">
        <ImageWithFallback src={LOCATION_IMAGES[location.id]} alt={isEn ? `The atmosphere at ${location.shortName}` : `Atmosferă la ${location.shortName}`} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1712]/85 via-[#0B1712]/10 to-[#0B1712]/15" />
        <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-[#10231B]/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
          {city}
        </span>
        <span className="absolute bottom-4 right-4 rounded-full bg-amber-400 px-3 py-1.5 text-[10px] font-bold text-[#12261E]">
          {isEn ? `Up to ${location.capacityEvents} guests` : `Până la ${location.capacityEvents} invitați`}
        </span>
        <div className="absolute bottom-4 left-5 right-5">
          <h2 className="font-serif text-2xl font-semibold leading-tight text-white sm:text-[1.7rem]">{location.shortName}</h2>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm leading-6 text-[#12261E]/70">{tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {location.highlights.map((highlight) => (
            <span key={highlight} className="rounded-full bg-[#F5F0E8] px-3 py-1.5 text-[10px] font-medium text-[#12261E]/80">{isEn ? LOCATION_HIGHLIGHTS_EN[location.id][highlight] ?? highlight : highlight}</span>
          ))}
        </div>

        <dl className="mt-5 space-y-3 border-t border-[#12261E]/10 pt-5 text-xs">
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-[#12261E]/55">{isEn ? "Address" : "Adresă"}</dt>
            <dd className="font-medium leading-5 text-[#12261E]">{isEn ? translateAddressToEnglish(location.address) : location.address}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-[#12261E]/55">{isEn ? "Opening hours" : "Program"}</dt>
            <dd className="font-medium leading-5 text-[#12261E]">{isEn ? translateHoursToEnglish(location.hours.display) : location.hours.display}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-[#12261E]/55">{isEn ? "Areas" : "Zone"}</dt>
            <dd className="font-medium leading-5 text-[#12261E]">{location.zones.map((zone) => isEn ? translateZoneToEnglish(zone) : zone).join(" · ")}</dd>
          </div>
        </dl>

        <button
          type="button"
          aria-expanded={holidaysExpanded}
          aria-controls="holiday-program-dialog"
          onClick={onToggleHolidays}
          className="mt-4 flex min-h-11 w-full items-center justify-between rounded-xl bg-[#F5F0E8] px-4 text-left text-xs font-semibold text-[#12261E] transition hover:bg-[#EEE5D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          <span>{isEn ? "Holiday opening hours" : "Program de sărbători"}</span>
          <span aria-hidden="true" className="text-base text-amber-800">{holidaysExpanded ? (isEn ? "Close hours ↑" : "Orarul deschis ↑") : (isEn ? "View hours →" : "Vezi orarul →")}</span>
        </button>

        <div className="mt-auto grid grid-cols-[minmax(0,1fr)_44px_44px] gap-2 border-t border-[#12261E]/10 pt-5">
          <Link href={localePath(locale, `/rezervari?locatie=${location.id}`)} className="flex min-h-11 min-w-0 items-center justify-center rounded-full bg-[#12261E] px-2 text-center text-[11px] font-bold text-amber-300 transition hover:bg-[#1B382C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 sm:px-4 sm:text-xs">{isEn ? "Book a table" : "Rezervă o masă"}</Link>
          <a href={`tel:${location.phone.replace(/\s+/g, "")}`} aria-label={isEn ? `Call ${location.shortName}: ${location.phone}` : `Sună la ${location.shortName}: ${location.phone}`} title={isEn ? "Call" : "Sună"} className="flex min-h-11 w-11 items-center justify-center rounded-full border border-[#12261E]/15 text-xs font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50 motion-reduce:transition-none"><Icon name="phone" size={14} /></a>
          <a href={mapUrl} target="_blank" rel="noreferrer" aria-label={isEn ? `Open map for ${location.shortName}` : `Deschide harta pentru ${location.shortName}`} title={isEn ? "Map" : "Hartă"} className="flex min-h-11 w-11 items-center justify-center rounded-full border border-[#12261E]/15 text-xs font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50 motion-reduce:transition-none"><Icon name="map-pin" size={14} /></a>
        </div>
      </div>
    </article>
  );
}
