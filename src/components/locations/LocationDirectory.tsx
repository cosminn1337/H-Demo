"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { LOCATIONS, type CityName, type LocationId } from "@/data/locations";
import { LocationCard } from "@/components/locations/LocationCard";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";
import {
  translateCityToEnglish,
} from "@/data/home-translations";
import {
  translateHolidayHoursToEnglish,
  translateHolidayLabelToEnglish,
} from "@/data/location-translations";

type CityFilter = "Toate orașele" | CityName;

const CITY_FILTERS: CityFilter[] = ["Toate orașele", "București", "Cluj-Napoca"];

export function LocationDirectory() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const [city, setCity] = useState<CityFilter>("Toate orașele");
  const [holidayLocationId, setHolidayLocationId] = useState<LocationId | null>(null);
  const holidayDialogRef = useRef<HTMLDialogElement>(null);
  const locations = useMemo(
    () => LOCATIONS.filter((location) => city === "Toate orașele" || location.city === city),
    [city]
  );
  const holidayLocation = LOCATIONS.find((location) => location.id === holidayLocationId) ?? null;

  useEffect(() => {
    const dialog = holidayDialogRef.current;
    if (holidayLocationId && dialog && !dialog.open) dialog.showModal();
    if (!holidayLocationId && dialog?.open) dialog.close();
  }, [holidayLocationId]);

  return (
    <div>
      <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-[#12261E]/10 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <p className="text-sm font-semibold text-[#12261E]">{isEn ? "Choose a city" : "Alege orașul"}</p>
          <p className="mt-1 text-xs text-[#12261E]/60">{isEn ? "Find the right Hanu’ for your next visit." : "Găsește casa potrivită pentru următoarea ta vizită."}</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label={isEn ? "Filter restaurants by city" : "Filtrează restaurantele după oraș"}>
          {CITY_FILTERS.map((filter) => {
            const selected = city === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setCity(filter);
                  setHolidayLocationId(null);
                }}
                className={`min-h-11 rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 ${selected ? "bg-[#12261E] text-amber-300" : "border border-[#12261E]/15 bg-[#FAF7F2] text-[#12261E] hover:border-amber-600"}`}
              >
                {isEn
                  ? filter === "Toate orașele" ? "All cities" : translateCityToEnglish(filter)
                  : filter}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mb-4 text-xs text-[#12261E]/60" aria-live="polite">{locations.length} {isEn ? (locations.length === 1 ? "location" : "locations") : (locations.length === 1 ? "locație" : "locații")} {isEn ? "shown" : "afișate"}</p>
      <div className={`grid items-stretch gap-6 ${city === "Cluj-Napoca" ? "lg:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"}`}>
        {locations.map((location) => (
          <LocationCard
            key={location.id}
            location={location}
            holidaysExpanded={holidayLocationId === location.id}
            onToggleHolidays={() => setHolidayLocationId((current) => current === location.id ? null : location.id)}
          />
        ))}
      </div>
      <dialog
        ref={holidayDialogRef}
        id="holiday-program-dialog"
        className="holiday-dialog"
        aria-labelledby="holiday-dialog-heading"
        onClose={() => setHolidayLocationId(null)}
        onClick={(event) => {
          if (event.target === holidayDialogRef.current) holidayDialogRef.current?.close();
        }}
      >
        {holidayLocation && (
          <div className="flex h-full max-h-full w-full flex-col overflow-hidden bg-[#FAF7F2] sm:rounded-3xl sm:shadow-2xl">
            <div className="relative shrink-0 overflow-hidden bg-[#12261E] px-6 pb-6 pt-7 text-[#FAF7F2] sm:px-8 sm:pb-7 sm:pt-8">
              <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full border border-amber-300/10" />
              <div className="absolute -right-2 -top-12 h-40 w-40 rounded-full border border-amber-300/10" />
              <div className="relative flex items-start justify-between gap-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">{isEn ? "Holiday hours · 2026–2027" : "Sărbători · 2026–2027"} · {isEn ? translateCityToEnglish(holidayLocation.city) : holidayLocation.city}</p>
                  <h2 id="holiday-dialog-heading" className="mt-2 font-serif text-3xl font-semibold">{holidayLocation.shortName}</h2>
                  <p className="mt-1 text-xs text-white/65">{isEn ? "Special opening hours" : "Program special de funcționare"}</p>
                </div>
                <button type="button" autoFocus onClick={() => holidayDialogRef.current?.close()} aria-label={isEn ? "Close holiday hours" : "Închide programul de sărbători"} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl text-white transition hover:border-amber-300 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">×</button>
              </div>
            </div>
            <div className="overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
              <ul className="divide-y divide-[#12261E]/10">
                {holidayLocation.holidaySchedule.map((holiday) => (
                  <li key={holiday.date} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5 first:pt-0 last:pb-0 sm:flex-nowrap">
                    <span className="flex h-10 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-[#12261E] font-serif text-sm font-semibold leading-none text-amber-300">
                      <span>{holiday.date.slice(8, 10)}</span>
                      <span className="mt-1 text-[8px] font-sans font-medium uppercase tracking-wide text-white/70">{holiday.date.slice(5, 7) === "12" ? (isEn ? "Dec" : "dec") : (isEn ? "Jan" : "ian")}</span>
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-medium text-[#12261E]">{isEn ? translateHolidayLabelToEnglish(holiday.date) : holiday.label}</span>
                    <span className={`ml-auto max-w-[58%] rounded-full px-3 py-1.5 text-right text-xs font-semibold sm:ml-0 sm:max-w-none ${holiday.isClosed ? "bg-red-50 text-red-800" : "bg-emerald-50 text-emerald-900"}`}>
                      {isEn ? translateHolidayHoursToEnglish(holiday.hours) : holiday.hours}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-[#12261E]/10 pt-4 text-xs leading-5 text-[#12261E]/60">{isEn ? "For confirmation of opening hours and availability, contact the location directly." : "Pentru confirmarea programului și a disponibilității, contactează direct locația."}</p>
            </div>
            <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-[#12261E]/10 bg-white px-5 py-4 sm:px-8">
              <a href={`tel:${holidayLocation.phone.replace(/\s+/g, "")}`} className="flex min-h-11 items-center justify-center rounded-full border border-[#12261E]/15 px-4 text-xs font-semibold text-[#12261E] hover:bg-[#FAF7F2]">{isEn ? "Call location" : "Sună locația"}</a>
              <Link href={localePath(locale, `/rezervari?locatie=${holidayLocation.id}`)} onClick={() => holidayDialogRef.current?.close()} className="flex min-h-11 items-center justify-center rounded-full bg-[#12261E] px-4 text-xs font-bold text-amber-300 hover:bg-[#1B382C]">{isEn ? "Book a table" : "Rezervă o masă"}</Link>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
