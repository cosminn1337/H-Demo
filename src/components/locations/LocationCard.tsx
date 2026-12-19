"use client";

import { useState } from "react";
import Link from "next/link";
import type { RestaurantLocation } from "@/data/locations";

interface LocationCardProps {
  location: RestaurantLocation;
}

const LOCATION_IMAGES: Record<RestaurantLocation["id"], string> = {
  uranus: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85",
  "oprea-soare": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85",
  "elena-lupescu": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1100&q=85",
  "palatul-mikes": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=85",
};

export function LocationCard({ location }: LocationCardProps) {
  const [showHolidays, setShowHolidays] = useState(false);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#12261E]/10 bg-white shadow-[0_8px_32px_rgba(18,38,30,0.06)] transition duration-300 hover:-translate-y-1 hover:border-amber-600/35 hover:shadow-[0_20px_48px_rgba(18,38,30,0.13)]">
      <div className="relative h-52 overflow-hidden bg-[#1B382C] sm:h-56">
        {/* Remote editorial photography supplied by the source image host. */}
        <div
          role="img"
          aria-label={`Atmosferă la ${location.shortName}`}
          className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url("${LOCATION_IMAGES[location.id]}")` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1712]/85 via-[#0B1712]/10 to-[#0B1712]/15" />
        <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-[#10231B]/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
          {location.city}
        </span>
        <span className="absolute bottom-4 right-4 rounded-full bg-amber-400 px-3 py-1.5 text-[10px] font-bold text-[#12261E]">
          Până la {location.capacityEvents} invitați
        </span>
        <div className="absolute bottom-4 left-5 right-5">
          <h2 className="font-serif text-2xl font-semibold leading-tight text-white sm:text-[1.7rem]">{location.shortName}</h2>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm leading-6 text-[#12261E]/70">{location.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {location.highlights.map((highlight) => (
            <span key={highlight} className="rounded-full bg-[#F5F0E8] px-3 py-1.5 text-[10px] font-medium text-[#12261E]/80">{highlight}</span>
          ))}
        </div>

        <dl className="mt-5 space-y-3 border-t border-[#12261E]/10 pt-5 text-xs">
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-[#12261E]/55">Adresă</dt>
            <dd className="font-medium leading-5 text-[#12261E]">{location.address}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-[#12261E]/55">Program</dt>
            <dd className="font-medium leading-5 text-[#12261E]">{location.hours.display}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-[#12261E]/55">Zone</dt>
            <dd className="font-medium leading-5 text-[#12261E]">{location.zones.join(" · ")}</dd>
          </div>
        </dl>

        <button
          type="button"
          aria-expanded={showHolidays}
          onClick={() => setShowHolidays((current) => !current)}
          className="mt-4 flex min-h-11 w-full items-center justify-between rounded-xl bg-[#F5F0E8] px-4 text-left text-xs font-semibold text-[#12261E] transition hover:bg-[#EEE5D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          <span>Program de sărbători</span>
          <span aria-hidden="true" className="text-base text-amber-800">{showHolidays ? "−" : "+"}</span>
        </button>
        {showHolidays && (
          <ul className="mt-2 divide-y divide-[#12261E]/10 rounded-xl border border-[#12261E]/10 px-4 text-xs">
            {location.holidaySchedule.map((holiday) => (
              <li key={holiday.date} className="flex items-center justify-between gap-3 py-2.5">
                <span className="font-medium text-[#12261E]">{holiday.label}</span>
                <span className={`text-right font-semibold ${holiday.isClosed ? "text-red-800" : "text-emerald-800"}`}>{holiday.hours}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto grid grid-cols-[1fr_auto_auto] gap-2 border-t border-[#12261E]/10 pt-5">
          <Link href={`/rezervari?locatie=${location.id}`} className="flex min-h-11 items-center justify-center rounded-full bg-[#12261E] px-4 text-xs font-bold text-amber-300 transition hover:bg-[#1B382C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700">Rezervă o masă</Link>
          <a href={`tel:${location.phone.replace(/\s+/g, "")}`} aria-label={`Sună la ${location.shortName}: ${location.phone}`} className="flex min-h-11 items-center justify-center rounded-full border border-[#12261E]/15 px-4 text-xs font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50">Sună</a>
          <a href={mapUrl} target="_blank" rel="noreferrer" aria-label={`Deschide harta pentru ${location.shortName}`} className="flex min-h-11 items-center justify-center rounded-full border border-[#12261E]/15 px-4 text-xs font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50">Hartă</a>
        </div>
      </div>
    </article>
  );
}
