"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CityName } from "@/data/locations";
import { PROMOTIONS, type PromotionStatus } from "@/data/promotions";
import { PageHero } from "@/components/ui/PageHero";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";
import { translateCityToEnglish } from "@/data/home-translations";
import { PROMOTION_EN } from "@/data/promotions-en";

const STATUS_TABS: Array<{ id: "all" | PromotionStatus; label: string }> = [
  { id: "all", label: "Toate" },
  { id: "active", label: "Active" },
  { id: "seasonal", label: "Sezoniere" },
  { id: "archived", label: "Arhivate" },
];

export default function PromotionsPage() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const [statusFilter, setStatusFilter] = useState<"all" | PromotionStatus>("all");
  const [cityFilter, setCityFilter] = useState<"all" | CityName>("all");

  const filteredPromotions = useMemo(() => {
    return PROMOTIONS.filter((promo) => {
      if (statusFilter !== "all" && promo.status !== statusFilter) return false;
      if (cityFilter !== "all" && !promo.cities.includes(cityFilter)) return false;
      return true;
    }).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [statusFilter, cityFilter]);

  const statusBadgeStyle = (status: PromotionStatus) => {
    if (status === "active") return "bg-emerald-50 text-emerald-900 ring-emerald-700/20";
    if (status === "seasonal") return "bg-amber-50 text-amber-950 ring-amber-600/30";
    return "bg-stone-100 text-stone-600 ring-stone-300";
  };

  const statusLabel = (status: PromotionStatus) => {
    if (isEn) {
      if (status === "active") return "Active";
      if (status === "seasonal") return "Seasonal";
      return "Archived";
    }
    if (status === "active") return "Activă";
    if (status === "seasonal") return "Sezonieră";
    return "Arhivată";
  };

  return (
    <>
      <PageHero
        eyebrow={isEn ? "Offers & loyalty · Bucharest & Cluj-Napoca" : "Oferte & fidelizare · București & Cluj-Napoca"}
        title={isEn ? "Hanu’ Berarilor promotions" : "Promoții Hanu' Berarilor"}
        description={isEn ? "Explore current and seasonal offers, then browse our archive of past campaigns." : "Explorează ofertele active și sezoniere, apoi consultă arhiva campaniilor trecute."}
        actions={<Link href={localePath(locale, "/evenimente")} className="inline-flex min-h-11 items-center rounded-full bg-amber-500 px-5 text-xs font-bold uppercase tracking-wider text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none">{isEn ? "Explore Winter Moments" : "Vezi oferta Winter Moments"}</Link>}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

      <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#12261E]/15 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.id;
            const label = isEn
              ? ({ all: "All", active: "Active", seasonal: "Seasonal", archived: "Archived" } as const)[tab.id]
              : tab.label;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`min-h-10 rounded-full px-4 text-xs font-semibold transition-colors motion-reduce:transition-none ${
                  active
                    ? "bg-[#12261E] text-amber-300"
                    : "bg-[#FAF7F2] text-[#12261E]/80 hover:bg-[#12261E]/10"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] p-1">
          {(["all", "București", "Cluj-Napoca"] as const).map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setCityFilter(city)}
              className={`min-h-10 rounded-full px-3 text-xs font-semibold transition-colors motion-reduce:transition-none ${
                cityFilter === city
                  ? "bg-amber-500 text-[#12261E]"
                  : "text-[#12261E]/75 hover:text-[#12261E]"
              }`}
            >
              {city === "all" ? (isEn ? "All cities" : "Toate orașele") : isEn ? translateCityToEnglish(city) : city}
            </button>
          ))}
        </div>
      </div>

      <section aria-label={isEn ? "Promotions" : "Listă promoții"} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredPromotions.map((promo) => {
          const copy = isEn ? PROMOTION_EN[promo.id] : undefined;
          const validUntil = promo.validUntil
            ? new Intl.DateTimeFormat(isEn ? "en-GB" : "ro-RO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${promo.validUntil}T12:00:00Z`))
            : null;
          return <article
            key={promo.id}
            className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
              promo.featured
                ? "border-amber-300/50 bg-[#12261E] text-[#FAF7F2] shadow-[0_12px_35px_rgba(18,38,30,.18)] hover:-translate-y-1 motion-reduce:transform-none"
                : promo.status === "archived"
                  ? "border-[#12261E]/10 bg-stone-50/80 opacity-85"
                  : "border-[#12261E]/15 bg-white shadow-sm"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${promo.featured ? "text-amber-300" : "text-amber-800"}`}>
                  {copy?.badge ?? promo.badge}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${statusBadgeStyle(
                    promo.status
                  )}`}
                >
                  {statusLabel(promo.status)}
                </span>
              </div>

              <h2 className={`mt-3 font-serif text-2xl font-semibold ${promo.featured ? "text-[#FAF7F2]" : "text-[#12261E]"}`}>
                {copy?.title ?? promo.title}
              </h2>

              <p className={`mt-2.5 text-sm leading-relaxed ${promo.featured ? "text-white/75" : "text-[#12261E]/80"}`}>
                {copy?.summary ?? promo.summary}
              </p>

              {promo.highlight && (
                <p className={`mt-4 inline-block rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${promo.featured ? "bg-amber-400 text-[#12261E] ring-amber-200" : "bg-[#FAF7F2] text-[#12261E] ring-[#12261E]/10"}`}>
                  {copy?.highlight ?? promo.highlight}
                </p>
              )}
            </div>

            <div className={`mt-6 flex items-center justify-between border-t pt-4 text-xs ${promo.featured ? "border-white/15 text-white/60" : "border-[#12261E]/10 text-[#12261E]/65"}`}>
              <span>{promo.cities.map((city) => isEn ? translateCityToEnglish(city) : city).join(" · ")}</span>
              <span>{promo.validUntil ? `${isEn ? "Until" : "Până la"} ${validUntil}` : promo.status === "seasonal" ? (isEn ? "Seasonal offer" : "Ofertă sezonieră") : (isEn ? "Ongoing" : "Permanent")}</span>
            </div>
            {promo.detailHref && <Link href={localePath(locale, promo.detailHref)} className={`mt-4 inline-flex min-h-10 items-center text-xs font-bold uppercase tracking-wider underline underline-offset-4 ${promo.featured ? "text-amber-300" : "text-[#12261E]"}`}>{isEn ? "View details ↗" : "Vezi detaliile ↗"}</Link>}
          </article>;
        })}
        {filteredPromotions.length === 0 && <p className="col-span-full rounded-2xl border border-dashed border-[#12261E]/20 p-8 text-center text-sm text-[#12261E]/70">{isEn ? "No promotions match these filters." : "Nu există promoții care să corespundă filtrelor."}</p>}
      </section>
      </div>
    </>
  );
}
