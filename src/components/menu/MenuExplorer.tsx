"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { LocationId } from "@/data/locations";
import {
  MENU_CATEGORIES,
  type DietaryTag,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";

interface MenuExplorerProps {
  items: MenuItem[];
  locationId: LocationId;
  locationName: string;
}

const DIETARY_TAGS: DietaryTag[] = [
  "Recomandarea Bucătarului",
  "Picant",
  "Vegetarian",
  "De Post",
  "Pentru 2+ persoane",
];

export function MenuExplorer({ items, locationId, locationName }: MenuExplorerProps) {
  const [categoryFilter, setCategoryFilter] = useState<"all" | MenuCategory>("all");
  const [tagFilter, setTagFilter] = useState<"all" | DietaryTag>("all");
  const [allergenFilter, setAllergenFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const allergenOptions = useMemo(
    () => [...new Set(items.flatMap((item) => item.allergens))].sort((a, b) => a.localeCompare(b, "ro")),
    [items]
  );

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return items.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }
      if (tagFilter !== "all" && !item.tags.includes(tagFilter)) {
        return false;
      }
      if (allergenFilter !== "all" && !item.allergens.includes(allergenFilter)) {
        return false;
      }
      if (normalizedQuery.length > 0) {
        const haystack = [
          item.name,
          item.description,
          item.category,
          item.beerPairing ?? "",
          ...item.allergens,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });
  }, [items, categoryFilter, tagFilter, allergenFilter, searchQuery]);

  const selectedItems = useMemo(
    () => items.filter((item) => selectedIds.includes(item.id)),
    [items, selectedIds]
  );

  const estimatedTotalRon = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.priceRon, 0),
    [selectedItems]
  );

  const toggleSelectItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setCategoryFilter("all");
    setTagFilter("all");
    setAllergenFilter("all");
    setSearchQuery("");
  };

  return (
    <div className="space-y-8">
      {/* Panou de filtre */}
      <section
        aria-label="Filtre meniu"
        className="rounded-2xl border border-[#12261E]/15 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          {/* Căutare */}
          <div className="lg:col-span-5">
            <label htmlFor="menu-search" className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/75">
              Caută preparat, bere sau alergen
            </label>
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ex: mici, rață, draft, gluten..."
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#12261E] placeholder:text-[#12261E]/45 focus:border-amber-600 focus:outline-none"
            />
          </div>

          {/* Filtru alergeni */}
          <div className="lg:col-span-4">
            <label htmlFor="menu-allergen" className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/75">
              Alergen
            </label>
            <select id="menu-allergen" value={allergenFilter} onChange={(event) => setAllergenFilter(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 text-xs text-[#12261E] focus:border-amber-600 focus:outline-none">
              <option value="all">Toți alergenii</option>
              {allergenOptions.map((allergen) => <option key={allergen} value={allergen}>{allergen}</option>)}
            </select>
          </div>

          {/* Reset */}
          <div className="flex items-center justify-between lg:col-span-3 lg:justify-end">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl border border-[#12261E]/20 px-4 py-2.5 text-xs font-semibold text-[#12261E] hover:bg-[#FAF7F2] transition-colors"
            >
              Resetează filtrele
            </button>
          </div>
        </div>

        {/* Categorii */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#12261E]/10 pt-4">
          <button
            type="button"
            onClick={() => setCategoryFilter("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              categoryFilter === "all"
                ? "bg-amber-500 text-[#12261E]"
                : "bg-[#FAF7F2] text-[#12261E]/80 hover:bg-[#12261E]/10"
            }`}
          >
            Toate categoriile
          </button>
          {MENU_CATEGORIES.map((category) => {
            const active = categoryFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setCategoryFilter(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-amber-500 text-[#12261E]"
                    : "bg-[#FAF7F2] text-[#12261E]/80 hover:bg-[#12261E]/10"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Tag-uri dietetice / recomandări */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#12261E]/60">
            Etichete:
          </span>
          <button
            type="button"
            onClick={() => setTagFilter("all")}
            className={`rounded-lg border px-2.5 py-1 text-xs transition-colors ${
              tagFilter === "all"
                ? "border-[#12261E] bg-[#12261E] text-white"
                : "border-[#12261E]/15 text-[#12261E]/75 hover:border-[#12261E]/40"
            }`}
          >
            Oricare
          </button>
          {DIETARY_TAGS.map((tag) => {
            const active = tagFilter === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setTagFilter(tag)}
                className={`rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                  active
                    ? "border-[#12261E] bg-[#12261E] text-white"
                    : "border-[#12261E]/15 text-[#12261E]/75 hover:border-[#12261E]/40"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </section>

      {/* Bară rezumat selecție „Notează pentru masă” */}
      {selectedItems.length > 0 && (
        <section
          aria-live="polite"
          className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-500/40 bg-[#12261E] px-5 py-4 text-[#FAF7F2] sm:flex-row sm:items-center"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Note pentru masă ({selectedItems.length}{" "}
              {selectedItems.length === 1 ? "preparat" : "preparate"})
            </p>
            <p className="mt-0.5 text-sm text-[#FAF7F2]/85">
              {selectedItems.map((item) => item.name).join(" · ")} —{" "}
              <strong className="text-amber-300">~{estimatedTotalRon} lei</strong>{" "}
              <span className="text-xs text-white/60">(câte unul din fiecare)</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="rounded-lg border border-white/20 px-3 py-2 text-xs font-medium text-[#FAF7F2]/85 hover:bg-white/10"
            >
              Golește
            </button>
            <Link
              href={`/rezervari?locatie=${locationId}&preparate=${selectedItems.map((item) => item.id).join(",")}`}
              className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#12261E] hover:bg-amber-400"
            >
              Mergi la rezervare
            </Link>
          </div>
        </section>
      )}

      {/* Rezultate */}
      <section aria-label="Preparate disponibile">
        <div className="mb-4 flex items-center justify-between text-xs text-[#12261E]/70">
          <span>
            <strong>{locationName}:</strong> {filteredItems.length} din {items.length} preparate
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#12261E]/25 bg-white p-10 text-center">
            <p className="font-serif text-xl text-[#12261E]">
              Nu am găsit preparate pentru filtrele alese.
            </p>
            <p className="mt-1 text-sm text-[#12261E]/70">
              Încearcă altă categorie, alt filtru sau resetează căutarea.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-[#12261E] px-4 py-2 text-xs font-semibold text-amber-300"
            >
              Arată tot meniul
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredItems.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                    isSelected
                      ? "border-amber-500 bg-amber-50/40 shadow-sm"
                      : "border-[#12261E]/15 bg-white hover:border-amber-500/50"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700">
                          {item.category} · {item.weight}
                        </span>
                        <h3 className="mt-1 font-serif text-xl font-semibold text-[#12261E]">
                          {item.name}
                        </h3>
                      </div>
                      <div className="text-right">
                        <span className="rounded-lg bg-[#12261E] px-3 py-1 text-sm font-semibold text-amber-300">
                          {item.priceRon} lei
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#12261E]/80">
                      {item.description}
                    </p>

                    {/* Tag-uri */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-medium text-[#12261E] ring-1 ring-[#12261E]/10"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className={`rounded-md px-2.5 py-1 text-[11px] ${item.locationIds ? "bg-emerald-950/5 text-[#12261E]/75" : "bg-amber-50 text-amber-900"}`}>
                        {item.locationIds ? "Disponibilitate confirmată" : `Demo · oraș: ${item.cities.join(" · ")}`}
                      </span>
                    </div>

                    {/* Pairing bere + preparat */}
                    {item.beerPairing && (
                      <div className="mt-4 rounded-xl border border-amber-500/25 bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#12261E]">
                        <span className="font-semibold text-amber-800">Pairing recomandat: </span>
                        {item.beerPairing}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#12261E]/10 pt-4 text-xs">
                    <div className="text-[#12261E]/65">
                      <span className="font-semibold text-[#12261E]">Alergeni: </span>
                      {item.allergens.length > 0 ? item.allergens.join(", ") : "Fără alergeni declarați"}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSelectItem(item.id)}
                      className={`rounded-lg px-3.5 py-1.5 font-semibold transition-colors ${
                        isSelected
                          ? "bg-[#12261E] text-amber-300"
                          : "border border-[#12261E]/20 text-[#12261E] hover:bg-[#FAF7F2]"
                      }`}
                    >
                      {isSelected ? "Adăugat la notă ✓" : "+ Notează pentru masă"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
