"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";
import { LOCATIONS, type CityName, type LocationId } from "@/data/locations";
import type { MenuItem, MenuSelection } from "@/data/menu";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { PageHero } from "@/components/ui/PageHero";

interface MenuExperienceProps {
  items: MenuItem[];
}

const CITIES: CityName[] = ["București", "Cluj-Napoca"];

export function MenuExperience({ items }: MenuExperienceProps) {
  const { locale } = useLocale();
  const [city, setCity] = useState<CityName>("București");
  const [locationId, setLocationId] = useState<LocationId>("uranus");
  const [selection, setSelection] = useState<MenuSelection[]>([]);

  const locations = useMemo(
    () => LOCATIONS.filter((location) => location.city === city),
    [city]
  );
  const selectedLocation = locations.find((location) => location.id === locationId) ?? locations[0];

  const locationItems = useMemo(
    () => items.filter((item) => item.locationIds
      ? item.locationIds.includes(selectedLocation.id)
      : item.cities.includes(city)),
    [items, selectedLocation.id, city]
  );
  const hasUnverifiedItems = locationItems.some((item) => !item.locationIds);
  const bookingHref = useMemo(() => {
    const params = new URLSearchParams({ locatie: selectedLocation.id });
    if (selection.length > 0) {
      params.set("preparate", selection.map(({ id, optionLabel }) => optionLabel ? `${id}::${optionLabel}` : id).join(","));
    }
    return localePath(locale, `/rezervari?${params.toString()}`);
  }, [locale, selectedLocation.id, selection]);

  const handleCityChange = (nextCity: CityName) => {
    const firstLocation = LOCATIONS.find((location) => location.city === nextCity);
    setCity(nextCity);
    setSelection([]);
    if (firstLocation) setLocationId(firstLocation.id);
  };

  return (
    <div className="pb-20">
      <PageHero
        eyebrow={`Din bucătăria Hanului · ${selectedLocation.city}`}
        title="Bucate de casă. Bere bună la masă."
        description="Alege casa pe care vrei s-o vizitezi și descoperă preparatele și recomandările ei."
        actions={<Link href={bookingHref} className="inline-flex min-h-11 items-center justify-center rounded-full bg-amber-500 px-5 text-xs font-bold text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none">Rezervă la {selectedLocation.shortName}</Link>}
      />

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#12261E]/10 bg-white px-5 py-5 shadow-sm sm:px-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-800">Personalizează meniul</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#12261E]">Unde vrei să mănânci?</h2>
            </div>
            <span className="pb-1 text-xs text-[#12261E]/55">{locations.length} {locations.length === 1 ? "locație" : "locații"} · {city}</span>
          </div>

          <div className="mt-5 flex flex-col gap-5 border-t border-[#12261E]/10 pt-5 lg:flex-row lg:items-center lg:gap-7">
            <div className="shrink-0">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#12261E]/55">Oraș</span>
              <div className="inline-flex rounded-full bg-[#F5F0E8] p-1" role="group" aria-label="Alege orașul pentru meniu">
                {CITIES.map((option) => {
                  const active = city === option;
                  return (
                    <button key={option} type="button" aria-pressed={active} onClick={() => handleCityChange(option)} className={`min-h-10 rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 ${active ? "bg-[#12261E] text-amber-300 shadow-sm" : "text-[#12261E]/70 hover:text-[#12261E]"}`}>
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hidden h-12 w-px shrink-0 bg-[#12261E]/10 lg:block" />

            <div className="min-w-0 flex-1">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#12261E]/55">Restaurant</span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Alege restaurantul pentru meniu">
                {locations.map((location) => {
                  const active = selectedLocation.id === location.id;
                  return (
                    <button key={location.id} type="button" aria-pressed={active} onClick={() => { setLocationId(location.id); setSelection([]); }} className={`min-h-10 rounded-full border px-4 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 ${active ? "border-[#12261E] bg-[#12261E] text-amber-300" : "border-[#12261E]/10 bg-white text-[#12261E]/75 hover:border-amber-600/50 hover:bg-[#FAF7F2]"}`}>
                      {location.shortName}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#12261E]/10 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-800">{selectedLocation.city} · Meniul casei</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold">{selectedLocation.shortName}</h2>
            <p className="mt-1 text-xs text-[#12261E]/60">{selectedLocation.hours.display}</p>
          </div>
          <Link href={bookingHref} className="text-xs font-semibold text-amber-900 underline decoration-amber-500/60 underline-offset-4">Rezervă la această locație →</Link>
        </div>
        {(selectedLocation.id === "oprea-soare" || selectedLocation.id === "elena-lupescu") && (
          <div className="mb-6 rounded-2xl border border-amber-500/25 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950">
            Micul dejun este disponibil până la ora 11:00. Preparatele de mic dejun includ o băutură la alegere: lapte, cafea sau ceai.
          </div>
        )}
        {hasUnverifiedItems && (
          <div role="note" className="mb-6 flex gap-3 rounded-2xl border border-amber-500/30 bg-amber-50 px-4 py-3.5 text-xs leading-5 text-amber-950">
            <span aria-hidden="true" className="font-bold">i</span>
            <p><strong>Disponibilitate de confirmat.</strong> Unele preparate sunt încă grupate după oraș. Verifică disponibilitatea și prețul direct la {selectedLocation.shortName}.</p>
          </div>
        )}
        {locationItems.length === 0 && (
          <div className="mb-6 rounded-2xl border border-[#12261E]/10 bg-white px-5 py-4 text-sm leading-6 text-[#12261E]/70">
            Meniul pentru această locație nu a fost încă adăugat. Alege Uranus pentru a consulta meniul disponibil acum.
          </div>
        )}
        <MenuExplorer key={selectedLocation.id} items={locationItems} locationId={selectedLocation.id} locationName={selectedLocation.shortName} onSelectionChange={setSelection} />
      </section>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={locale === "en" ? "Back to top" : "Înapoi sus"}
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#12261E] px-4 text-xs font-semibold text-amber-300 shadow-lg transition hover:bg-[#1B382C] md:hidden"
      >
        ↑ {locale === "en" ? "Top" : "Sus"}
      </button>
    </div>
  );
}
