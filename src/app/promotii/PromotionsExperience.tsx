"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CityName } from "@/data/locations";
import { PROMOTIONS, type PromotionStatus } from "@/data/promotions";
import { PageHero } from "@/components/ui/PageHero";

const STATUS_TABS: Array<{ id: "all" | PromotionStatus; label: string }> = [
  { id: "all", label: "Toate" },
  { id: "active", label: "Active" },
  { id: "seasonal", label: "Sezoniere" },
  { id: "archived", label: "Arhivate" },
];

export default function PromotionsPage() {
  const [statusFilter, setStatusFilter] = useState<"all" | PromotionStatus>("all");
  const [cityFilter, setCityFilter] = useState<"all" | CityName>("all");

  const filteredPromotions = useMemo(() => {
    return PROMOTIONS.filter((promo) => {
      if (statusFilter !== "all" && promo.status !== statusFilter) return false;
      if (cityFilter !== "all" && !promo.cities.includes(cityFilter)) return false;
      return true;
    });
  }, [statusFilter, cityFilter]);

  const statusBadgeStyle = (status: PromotionStatus) => {
    if (status === "active") return "bg-emerald-50 text-emerald-900 ring-emerald-700/20";
    if (status === "seasonal") return "bg-amber-50 text-amber-950 ring-amber-600/30";
    return "bg-stone-100 text-stone-600 ring-stone-300";
  };

  const statusLabel = (status: PromotionStatus) => {
    if (status === "active") return "Activă";
    if (status === "seasonal") return "Sezonieră";
    return "Arhivată";
  };

  return (
    <>
      <PageHero
        eyebrow="Oferte & fidelizare · București & Cluj-Napoca"
        title="Promoții Hanu' Berarilor"
        description="Explorează ofertele active și sezoniere, apoi consultă arhiva campaniilor trecute."
        actions={<Link href="/evenimente" className="inline-flex min-h-11 items-center rounded-full bg-amber-500 px-5 text-xs font-bold uppercase tracking-wider text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none">Vezi oferta Winter Moments</Link>}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

      {/* Filtre */}
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#12261E]/15 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.id;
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
                {tab.label}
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
              {city === "all" ? "Toate orașele" : city}
            </button>
          ))}
        </div>
      </div>

      {/* Listă promoții */}
      <section aria-label="Listă promoții" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredPromotions.map((promo) => (
          <article
            key={promo.id}
            className={`flex flex-col justify-between rounded-2xl border p-6 ${
              promo.status === "archived"
                ? "border-[#12261E]/10 bg-stone-50/80 opacity-85"
                : "border-[#12261E]/15 bg-white shadow-sm"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-800">
                  {promo.badge}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${statusBadgeStyle(
                    promo.status
                  )}`}
                >
                  {statusLabel(promo.status)}
                </span>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#12261E]">
                {promo.title}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-[#12261E]/80">
                {promo.summary}
              </p>

              {promo.highlight && (
                <p className="mt-4 inline-block rounded-lg bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#12261E] ring-1 ring-[#12261E]/10">
                  {promo.highlight}
                </p>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#12261E]/10 pt-4 text-xs text-[#12261E]/65">
              <span>{promo.cities.join(" · ")}</span>
              <span>{promo.validUntil ? `Până la ${promo.validUntil}` : "Permanent"}</span>
            </div>
          </article>
        ))}
        {[
          { href: "/oferte-craciun", title: "Oferte de Crăciun", text: "Descoperă opțiunile de sezon și solicită detalii pentru masa sau evenimentul tău." },
          { href: "/promotii/revelion-2027", title: "Revelion 2027 la Han", text: "Meniu festiv, open bar și program artistic la Uranus sau Casa Oprea Soare." },
        ].map((offer) => (
          <Link key={offer.href} href={offer.href} className="group flex min-h-64 flex-col justify-between rounded-2xl border border-amber-700/25 bg-[#12261E] p-6 text-[#FAF7F2] shadow-sm transition hover:-translate-y-1 hover:border-amber-400/60 motion-reduce:transform-none motion-reduce:transition-none">
            <div><span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-300">Ofertă specială</span><h2 className="mt-3 font-serif text-2xl font-semibold">{offer.title}</h2><p className="mt-2.5 text-sm leading-relaxed text-white/75">{offer.text}</p></div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-300">Vezi detaliile <span aria-hidden="true">↗</span></span>
          </Link>
        ))}
      </section>
      </div>
    </>
  );
}
