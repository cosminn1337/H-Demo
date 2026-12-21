"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MENU_ITEMS, type MenuItem } from "@/data/menu";
import { LOCATIONS, type LocationId } from "@/data/locations";
import { useLocale } from "@/lib/useLocale";
import { getMenuItemDisplay } from "@/data/menu-translations";
import { localePath } from "@/lib/locale-path";

function normalizedName(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function recommendItems(items: MenuItem[], guests: number): string[] {
  const name = (part: string) => items.find((item) => normalizedName(item.name).includes(normalizedName(part)));
  const recommended: string[] = [];
  const smallGroup = name("Metru de mici");
  const beer = items.find((item) => item.category === "Bere" && normalizedName(item.name).startsWith("metru"));
  if (smallGroup) recommended.push(smallGroup.id);
  if (guests >= 5) {
    const platter = name(guests >= 9 ? "Platou Gloria Berii" : "Platou Carne & Co.");
    if (platter) recommended.push(platter.id);
  }
  if (guests >= 9) {
    const sausages = name("Metru de cârnați");
    const pork = name("Metru de porc");
    if (sausages) recommended.push(sausages.id);
    if (pork) recommended.push(pork.id);
  }
  if (beer) recommended.push(beer.id);
  return recommended;
}

export function GroupMealConfigurator() {
  const { locale } = useLocale();
  const en = locale === "en";
  const [locationId, setLocationId] = useState<LocationId>("uranus");
  const [guests, setGuests] = useState(4);
  const options = useMemo(() => MENU_ITEMS.filter((item) => {
    if (!item.locationIds?.includes(locationId)) return false;
    const name = normalizedName(item.name);
    return (item.category !== "Bere" && /metru de mici|metru de carnati|metru de porc|platou carne & co\.|platou gloria berii/.test(name)) ||
      (item.category === "Bere" && name.startsWith("metru"));
  }), [locationId]);
  const recommendations = useMemo(() => recommendItems(options, guests), [options, guests]);
  const selectionKey = `${locationId}:${guests}`;
  const [selectionOverride, setSelectionOverride] = useState<{ key: string; ids: string[] } | null>(null);
  const selectedIds = selectionOverride?.key === selectionKey ? selectionOverride.ids : recommendations;

  const selectedItems = options.filter((item) => selectedIds.includes(item.id));
  const total = selectedItems.reduce((sum, item) => sum + item.priceRon, 0);
  const perPerson = selectedItems.length > 0 ? total / guests : 0;
  const selectedLocation = LOCATIONS.find((item) => item.id === locationId) ?? LOCATIONS[0];
  const reservationHref = localePath(locale, `/rezervari?locatie=${locationId}&persoane=${guests}${selectedIds.length ? `&preparate=${encodeURIComponent(selectedIds.join(","))}` : ""}`);

  function toggleItem(itemId: string) {
    setSelectionOverride({ key: selectionKey, ids: selectedIds.includes(itemId) ? selectedIds.filter((id) => id !== itemId) : [...selectedIds, itemId] });
  }

  return <section aria-labelledby="group-meal-title" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="overflow-hidden rounded-3xl border border-[#12261E]/10 bg-[#12261E] text-[#FAF7F2] shadow-[0_18px_48px_rgba(18,38,30,.12)]">
      <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[.8fr_1.2fr] lg:p-11">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-amber-300">{en ? "Made for sharing" : "De împărțit la masă"}</p>
          <h2 id="group-meal-title" className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">{en ? "Group table" : "Masă de grup"}</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75">{en ? "Choose your group size and restaurant. We’ll suggest a combination of sharing platters, grilled favourites and beer available at that location." : "Alege câți sunteți și locația. Îți propunem o combinație cu metri, platouri și bere care există în meniul acelei case."}</p>
          <label className="mt-6 block text-xs font-semibold uppercase tracking-wider text-amber-200">{en ? "Restaurant" : "Locația"}<select value={locationId} onChange={(event) => setLocationId(event.target.value as LocationId)} className="mt-2 min-h-11 w-full rounded-xl border border-white/20 bg-white px-3 text-sm font-medium text-[#12261E] focus:outline-2 focus:outline-amber-400">{LOCATIONS.map((location) => <option key={location.id} value={location.id}>{location.shortName}</option>)}</select></label>
          <label className="mt-5 block text-xs font-semibold uppercase tracking-wider text-amber-200">{en ? "How many guests?" : "Câți sunteți?"} <span className="text-white">{guests} {en ? "guests" : "persoane"}</span><input aria-label={en ? "Number of guests, from 2 to 12" : "Număr persoane, de la 2 la 12"} type="range" min="2" max="12" step="1" value={guests} onChange={(event) => setGuests(Number(event.target.value))} className="mt-4 h-2 w-full cursor-pointer accent-amber-400" /></label>
          <div className="mt-2 flex justify-between text-[10px] text-white/55"><span>{en ? "2 guests" : "2 persoane"}</span><span>{en ? "12 guests" : "12 persoane"}</span></div>
        </div>
        <div>
          <div className="flex items-center justify-between gap-3"><h3 className="font-serif text-xl font-semibold">{en ? "Suggested combination" : "Combinație orientativă"}</h3><span className="rounded-full border border-amber-300/30 px-3 py-1 text-[10px] text-amber-200">{selectedLocation.shortName}</span></div>
          {options.length === 0 ? <p className="mt-4 rounded-2xl border border-amber-200/20 bg-white/5 p-4 text-sm text-white/75">{en ? "Group menu items are not available for this restaurant yet." : "Nu avem încă produse de grup introduse pentru această locație."}</p> : <>
            {!options.some((item) => item.category !== "Bere") && <p className="mt-4 rounded-xl border border-amber-200/20 bg-white/5 p-3 text-xs leading-relaxed text-white/70">{en ? "Only metre beer is currently listed for this restaurant. Group dishes will appear here once its menu is available." : "Pentru această locație avem introdus momentan doar bere la metru. Preparatele de grup se vor putea selecta când meniul lor va fi disponibil."}</p>}
            <div className="mt-4 grid gap-2 sm:grid-cols-2">{options.map((item) => {
            const selected = selectedIds.includes(item.id);
            const display = getMenuItemDisplay(item, locale);
            return <label key={item.id} className={`flex min-h-16 cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2.5 transition duration-200 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none ${selected ? "border-amber-400/70 bg-amber-300/10" : "border-white/10 bg-white/[.035] hover:border-amber-300/35"}`}><span className="flex min-w-0 items-center gap-2"><input type="checkbox" checked={selected} onChange={() => toggleItem(item.id)} className="accent-amber-400" /><span className="min-w-0"><span className="block text-xs font-semibold">{display.name}</span><span className="mt-0.5 block text-[10px] text-white/55">{item.weight}</span></span></span><span className="shrink-0 text-xs font-semibold text-amber-200">{item.priceRon} lei</span></label>;
          })}</div></>}
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-5"><div><p className="text-[10px] font-semibold uppercase tracking-wider text-white/55">{en ? "Selected items estimate" : "Estimare produse selectate"}</p><p className="mt-1 font-serif text-2xl font-semibold text-amber-300">{total.toLocaleString(en ? "en-GB" : "ro-RO")} lei <span className="font-sans text-xs font-normal text-white/65">{en ? `total · ${(total / guests).toFixed(2)} lei / person` : `total · ${perPerson.toFixed(2).replace(".", ",")} lei / pers.`}</span></p></div><Link href={reservationHref} className="inline-flex min-h-11 items-center justify-center rounded-full bg-amber-400 px-5 text-xs font-bold text-[#12261E] transition hover:-translate-y-0.5 hover:bg-amber-300 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none">{en ? "Book a group table →" : "Rezervă masa de grup →"}</Link></div>
          <p className="mt-3 text-[10px] leading-relaxed text-white/50">{en ? "Estimate includes one of each selected item. The restaurant will confirm suitable quantities and availability." : "Estimare pentru câte o unitate din fiecare produs selectat. Cantitatea potrivită grupului și disponibilitatea se confirmă cu restaurantul."}</p>
        </div>
      </div>
    </div>
  </section>;
}
