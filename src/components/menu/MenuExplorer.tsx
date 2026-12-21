"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { LocationId } from "@/data/locations";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";
import {
  getDietaryTagLabel,
  getMenuCategoryLabel,
  getMenuCityLabel,
  getMenuItemDisplay,
} from "@/data/menu-translations";
import {
  MENU_CATEGORIES,
  type DietaryTag,
  type MenuCategory,
  type MenuItem,
  type MenuSelection,
} from "@/data/menu";

interface MenuExplorerProps {
  items: MenuItem[];
  locationId: LocationId;
  locationName: string;
  onSelectionChange: (selection: MenuSelection[]) => void;
}

const DIETARY_TAGS: DietaryTag[] = [
  "Recomandarea Bucătarului",
  "Picant",
  "Vegetarian",
  "De Post",
  "Pentru 2+ persoane",
];

export function MenuExplorer({ items, locationId, locationName, onSelectionChange }: MenuExplorerProps) {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const [categoryFilter, setCategoryFilter] = useState<"all" | MenuCategory>("all");
  const [tagFilter, setTagFilter] = useState<"all" | DietaryTag>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const availableCategories = useMemo(
    () => MENU_CATEGORIES.filter((category) => items.some((item) => item.category === category)),
    [items]
  );
  const availableTags = useMemo(
    () => DIETARY_TAGS.filter((tag) => items.some((item) => item.tags.includes(tag))),
    [items]
  );

  const filteredItems = useMemo(() => {
    const normalizeText = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
    const normalizedQuery = normalizeText(searchQuery.trim());

    return items.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }
      if (tagFilter !== "all" && !item.tags.includes(tagFilter)) {
        return false;
      }
      if (normalizedQuery.length > 0) {
        const display = getMenuItemDisplay(item, locale);
        const haystack = [
          item.name,
          item.description,
          item.category,
          item.beerPairing ?? "",
          ...(item.allergens ?? []),
          display.name,
          display.description,
          display.category,
          display.beerPairing ?? "",
          ...display.tags,
        ]
          .map(normalizeText)
          .join(" ");
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });
  }, [items, categoryFilter, tagFilter, searchQuery, locale]);

  const displayedItems = useMemo(() => categoryFilter === "all"
    ? [...filteredItems].sort((left, right) => MENU_CATEGORIES.indexOf(left.category) - MENU_CATEGORIES.indexOf(right.category))
    : filteredItems, [filteredItems, categoryFilter]);

  const selectedItems = useMemo(
    () => items.filter((item) => selectedIds.includes(item.id)),
    [items, selectedIds]
  );

  const selectedItemChoices = useMemo<MenuSelection[]>(() => selectedItems.map((item) => ({
    id: item.id,
    optionLabel: selectedVariants[item.id] ?? item.priceOptions?.[0]?.label,
  })), [selectedItems, selectedVariants]);

  const estimatedTotalRon = useMemo(() => selectedItems.reduce((sum, item) => {
    const selectedOption = item.priceOptions?.find((option) => option.label === selectedVariants[item.id]);
    return sum + (selectedOption?.priceRon ?? item.priceOptions?.[0]?.priceRon ?? item.priceRon);
  }, 0), [selectedItems, selectedVariants]);

  const toggleSelectItem = (id: string) => {
    const nextIds = selectedIds.includes(id) ? selectedIds.filter((itemId) => itemId !== id) : [...selectedIds, id];
    setSelectedIds(nextIds);
    onSelectionChange(nextIds.map((itemId) => ({
      id: itemId,
      optionLabel: selectedVariants[itemId] ?? items.find((item) => item.id === itemId)?.priceOptions?.[0]?.label,
    })));
  };

  const selectVariant = (itemId: string, optionLabel: string) => {
    const nextVariants = { ...selectedVariants, [itemId]: optionLabel };
    setSelectedVariants(nextVariants);
    onSelectionChange(selectedIds.map((selectedId) => ({
      id: selectedId,
      optionLabel: nextVariants[selectedId] ?? items.find((item) => item.id === selectedId)?.priceOptions?.[0]?.label,
    })));
  };

  const resetFilters = () => {
    setCategoryFilter("all");
    setTagFilter("all");
    setSearchQuery("");
  };

  return (
    <div className="space-y-8">
      <section
        aria-label={isEn ? "Menu filters" : "Filtre meniu"}
        className="rounded-2xl border border-[#12261E]/15 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <label htmlFor="menu-search" className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/75">
              {isEn ? "Search the menu" : "Caută în meniu"}
            </label>
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEn ? "e.g. mici, duck, beer, papanași..." : "ex: mici, rață, bere, papanași..."}
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#12261E] placeholder:text-[#12261E]/45 focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs leading-5 text-[#12261E]/65">
              {isEn ? "For ingredient and allergen information, scan the QR code in the restaurant." : "Pentru ingrediente și alergeni, scanează QR-ul disponibil în restaurant."}
            </p>
          </div>

          <div className="flex items-center justify-between lg:col-span-3 lg:justify-end">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl border border-[#12261E]/20 px-4 py-2.5 text-xs font-semibold text-[#12261E] hover:bg-[#FAF7F2] transition-colors"
            >
              {isEn ? "Reset filters" : "Resetează filtrele"}
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#12261E]/10 pt-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#12261E]/60">{isEn ? "Tags:" : "Etichete:"}</span>
          <button
            type="button"
            aria-pressed={tagFilter === "all"}
            onClick={() => setTagFilter("all")}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${tagFilter === "all" ? "border-[#12261E] bg-[#12261E] text-white" : "border-[#12261E]/15 text-[#12261E]/75 hover:border-[#12261E]/40"}`}
          >{isEn ? "Any" : "Oricare"}</button>
          {availableTags.map((tag) => {
            const active = tagFilter === tag;
            const iconName = tag === "Picant" ? "flame" : tag === "Vegetarian" || tag === "De Post" ? "leaf" : "utensils";
            return <button key={tag} type="button" aria-pressed={active} onClick={() => setTagFilter(tag)} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${active ? "border-[#12261E] bg-[#12261E] text-white" : "border-[#12261E]/15 text-[#12261E]/75 hover:border-[#12261E]/40"}`}><Icon name={iconName} size={13} />{getDietaryTagLabel(tag, locale)}</button>;
          })}
        </div>
      </section>

      <nav aria-label={isEn ? "Menu categories" : "Categorii din meniu"} className="sticky top-[68px] z-30 -mx-4 overflow-x-auto border-y border-[#12261E]/10 bg-[#FAF7F2]/95 px-4 py-3 shadow-sm backdrop-blur sm:mx-0 sm:rounded-2xl sm:border md:static md:overflow-visible md:shadow-none">
        <div className="flex w-max min-w-full gap-2 md:w-auto md:flex-wrap">
          <button
            type="button"
            aria-pressed={categoryFilter === "all"}
            onClick={() => setCategoryFilter("all")}
            className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors motion-reduce:transition-none ${
              categoryFilter === "all"
                ? "bg-amber-500 text-[#12261E]"
                : "bg-[#FAF7F2] text-[#12261E]/80 hover:bg-[#12261E]/10"
            }`}
          >
            {isEn ? "All categories" : "Toate categoriile"}
          </button>
          {availableCategories.map((category) => {
            const active = categoryFilter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setCategoryFilter(category)}
                className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors motion-reduce:transition-none ${
                  active
                    ? "bg-amber-500 text-[#12261E]"
                    : "bg-[#FAF7F2] text-[#12261E]/80 hover:bg-[#12261E]/10"
                }`}
              >
                {getMenuCategoryLabel(category, locale)}
              </button>
            );
          })}
        </div>
      </nav>

      {selectedItems.length > 0 && (
        <section
          aria-live="polite"
          className="sticky bottom-3 z-30 flex flex-col justify-between gap-4 rounded-2xl border border-amber-500/40 bg-[#12261E]/[.98] px-5 py-4 text-[#FAF7F2] shadow-[0_12px_42px_rgba(9,24,17,0.24)] backdrop-blur sm:static sm:flex-row sm:items-center sm:shadow-sm"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              {isEn ? `Table note (${selectedItems.length} ${selectedItems.length === 1 ? "item" : "items"})` : <>Note pentru masă ({selectedItems.length} {selectedItems.length === 1 ? "preparat" : "preparate"})</>}
            </p>
            <p className="mt-0.5 text-sm text-[#FAF7F2]/85">
              {selectedItems.map((item) => getMenuItemDisplay(item, locale).name).join(" · ")} —{" "}
              <strong className="text-amber-300">~{estimatedTotalRon} lei</strong>{" "}
              <span className="text-xs text-white/60">{isEn ? "(one of each)" : "(câte unul din fiecare)"}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedIds([]);
                onSelectionChange([]);
              }}
              className="rounded-lg border border-white/20 px-3 py-2 text-xs font-medium text-[#FAF7F2]/85 hover:bg-white/10"
            >
              {isEn ? "Clear" : "Golește"}
            </button>
            <Link
              href={createReservationHref(locale, locationId, selectedItemChoices)}
              className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#12261E] hover:bg-amber-400"
            >
              {isEn ? "Continue to booking" : "Mergi la rezervare"}
            </Link>
          </div>
        </section>
      )}

      <section aria-label={isEn ? "Available dishes" : "Preparate disponibile"}>
        <div className="mb-4 flex items-center justify-between text-xs text-[#12261E]/70">
          <span>
            <strong>{locationName}:</strong> {isEn ? `${filteredItems.length} of ${items.length} items` : `${filteredItems.length} din ${items.length} preparate`}
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#12261E]/25 bg-white p-10 text-center">
            <p className="font-serif text-xl text-[#12261E]">
              {isEn ? "No dishes match your filters." : "Nu am găsit preparate pentru filtrele alese."}
            </p>
            <p className="mt-1 text-sm text-[#12261E]/70">
              {isEn ? "Try another category or filter, or reset your search." : "Încearcă altă categorie, alt filtru sau resetează căutarea."}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-[#12261E] px-4 py-2 text-xs font-semibold text-amber-300"
            >
              {isEn ? "Show the full menu" : "Arată tot meniul"}
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {displayedItems.map((item, index) => {
              const display = getMenuItemDisplay(item, locale);
              const isSelected = selectedIds.includes(item.id);
              const selectedOption = item.priceOptions?.find((option) => option.label === selectedVariants[item.id]) ?? item.priceOptions?.[0];
              const startsCategory = index === 0 || displayedItems[index - 1]?.category !== item.category;
              return (
                <div key={item.id} className="contents">
                {categoryFilter === "all" && startsCategory && <h3 className="col-span-full mt-5 border-b border-[#12261E]/10 pb-2 font-serif text-2xl font-semibold text-[#12261E] first:mt-0">{getMenuCategoryLabel(item.category, locale)}</h3>}
                <article
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition duration-300 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${
                    isSelected
                      ? "border-amber-500 bg-amber-50/40 shadow-sm"
                      : item.tags.includes("Recomandarea Bucătarului") || item.tags.includes("Pentru 2+ persoane")
                        ? "border-amber-500/30 bg-white shadow-sm hover:border-amber-500/60"
                        : "border-[#12261E]/15 bg-white hover:border-amber-500/50"
                  }`}
                >
                  <div>
                    {(item.tags.includes("Recomandarea Bucătarului") || item.tags.includes("Pentru 2+ persoane")) && <div className="mb-3 flex flex-wrap gap-1.5">{item.tags.filter((tag) => tag === "Recomandarea Bucătarului" || tag === "Pentru 2+ persoane").map((tag) => <span key={tag} className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${tag === "Recomandarea Bucătarului" ? "bg-[#12261E] text-amber-300" : "bg-amber-50 text-amber-950 ring-1 ring-amber-600/20"}`}><Icon name="utensils" size={12} />{tag}</span>)}</div>}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        {(item.weight || categoryFilter !== "all") && <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700">{categoryFilter === "all" ? item.weight : `${item.category}${item.weight ? ` · ${item.weight}` : ""}`}</span>}
                        <h3 className="mt-1 font-serif text-xl font-semibold text-[#12261E]">
                          {display.name}
                        </h3>
                      </div>
                      <div className="text-right">
                        <span className="rounded-lg bg-[#12261E] px-3 py-1 text-sm font-semibold text-amber-300">
                          {selectedOption?.priceRon ?? item.priceRon} lei
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#12261E]/80">
                      {display.description}
                    </p>

                    {item.priceOptions && (
                      <div className="mt-3" role="group" aria-label={isEn ? `Choose a size for ${display.name}` : `Alege gramajul pentru ${item.name}`}>
                        <p className="mb-1.5 text-[11px] font-semibold text-[#12261E]/65">{isEn ? "Choose an option" : "Alege varianta"}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.priceOptions.map((option) => (
                            <button key={option.label} type="button" aria-pressed={selectedOption?.label === option.label}
                              onClick={() => selectVariant(item.id, option.label)}
                              className={`rounded-lg border px-2.5 py-1.5 text-[11px] ${selectedOption?.label === option.label ? "border-[#12261E] bg-[#12261E] font-semibold text-amber-300" : "border-[#12261E]/15 text-[#12261E]/75 hover:border-amber-600"}`}>
                              {option.label} · {option.priceRon} lei
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tag-uri */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.filter((tag) => tag !== "Recomandarea Bucătarului" && tag !== "Pentru 2+ persoane").map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-medium text-[#12261E] ring-1 ring-[#12261E]/10"
                        >
                          {getDietaryTagLabel(tag, locale)}
                        </span>
                      ))}
                      <span className={`rounded-md px-2.5 py-1 text-[11px] ${item.locationIds ? "bg-emerald-950/5 text-[#12261E]/75" : "bg-amber-50 text-amber-900"}`}>
                        {item.locationIds
                          ? isEn ? "Availability confirmed" : "Disponibilitate confirmată"
                          : `${isEn ? "To be confirmed" : "De confirmat"} · ${item.cities.map((city) => getMenuCityLabel(city, locale)).join(" · ")}`}
                      </span>
                    </div>

                    {/* Pairing bere + preparat */}
                    {display.beerPairing && (
                      <div className="mt-4 rounded-xl border border-amber-500/25 bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#12261E]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800"><Icon name="beer" size={13} />{isEn ? "Beer pairing: " : "Sugestie de pairing: "}</span>
                        {display.beerPairing}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#12261E]/10 pt-4 text-xs">
                    <div className="text-[#12261E]/65">
              <span className="font-semibold text-[#12261E]">{isEn ? "Allergens: " : "Alergeni: "}</span>
                      {item.allergens?.length ? item.allergens.join(", ") : (display.allergenNote ?? (isEn ? "Please check directly with the restaurant." : "Verifică informațiile direct la restaurant."))}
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
                      {isSelected ? (isEn ? "Added to note ✓" : "Adăugat la notă ✓") : (isEn ? "+ Add to table note" : "+ Notează pentru masă")}
                    </button>
                  </div>
                </article>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function createReservationHref(locale: "ro" | "en", locationId: LocationId, selection: MenuSelection[]): string {
  const params = new URLSearchParams({ locatie: locationId });
  if (selection.length > 0) {
    params.set("preparate", selection.map(({ id, optionLabel }) => optionLabel ? `${id}::${optionLabel}` : id).join(","));
  }
  return localePath(locale, `/rezervari?${params.toString()}`);
}
