"use client";

import { useMemo, useState } from "react";
import { LOCATIONS, type CityName } from "@/data/locations";
import { LocationCard } from "@/components/locations/LocationCard";

type CityFilter = "Toate orașele" | CityName;

const CITY_FILTERS: CityFilter[] = ["Toate orașele", "București", "Cluj-Napoca"];

export function LocationDirectory() {
  const [city, setCity] = useState<CityFilter>("Toate orașele");
  const locations = useMemo(
    () => LOCATIONS.filter((location) => city === "Toate orașele" || location.city === city),
    [city]
  );

  return (
    <div>
      <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-[#12261E]/10 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <p className="text-sm font-semibold text-[#12261E]">Alege orașul</p>
          <p className="mt-1 text-xs text-[#12261E]/60">Găsește casa potrivită pentru următoarea ta vizită.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrează restaurantele după oraș">
          {CITY_FILTERS.map((filter) => {
            const selected = city === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selected}
                onClick={() => setCity(filter)}
                className={`min-h-11 rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 ${selected ? "bg-[#12261E] text-amber-300" : "border border-[#12261E]/15 bg-[#FAF7F2] text-[#12261E] hover:border-amber-600"}`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mb-4 text-xs text-[#12261E]/60" aria-live="polite">{locations.length} {locations.length === 1 ? "locație" : "locații"} afișate</p>
      <div className={`grid items-stretch gap-6 ${city === "Cluj-Napoca" ? "lg:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"}`}>
        {locations.map((location) => <LocationCard key={location.id} location={location} />)}
      </div>
    </div>
  );
}
