"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LOCATIONS, type LocationId } from "@/data/locations";
import { PageHero } from "@/components/ui/PageHero";
import { EventInquiryForm, type InquiryEventType } from "@/components/events/EventInquiryForm";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";

type EventType = InquiryEventType;

const EVENT_PACKAGES: Array<{
  type: EventType;
  basePricePerGuest: number;
  summary: string;
  includes: string[];
}> = [
  {
    type: "Nuntă",
    basePricePerGuest: 390,
    summary: "Meniu festiv în mai multe pași, open bar de bere și vin, aranjamente de bază.",
    includes: ["Aperitive & fripturi la alegere", "Bere HB la halbă & selecție vinuri", "Coordonare dedicată"],
  },
  {
    type: "Botez",
    basePricePerGuest: 310,
    summary: "Atmosferă caldă de familie, meniu adaptabil și opțiuni pentru copii.",
    includes: ["Meniu tradițional & desert", "Pachet băuturi răcoritoare + bere", "Zonă salon sau terasă"],
  },
  {
    type: "Corporate",
    basePricePerGuest: 260,
    summary: "Cine de echipă, lansări sau conferințe cu facturare pe companie și suport tehnic.",
    includes: ["Bufet sau meniu a la carte", "Factură fiscală & ofertă personalizată", "Acces facil centru"],
  },
  {
    type: "Aniversare",
    basePricePerGuest: 290,
    summary: "Platouri de berărie, muzică live (în locațiile eligibile) și tort festiv.",
    includes: ["Platouri de cărnuri & pairing", "Rezervare de grup", "Opțiuni vegetariene"],
  },
];

const EVENT_PACKAGE_EN: Partial<Record<EventType, {
  title: string;
  summary: string;
  includes: string[];
}>> = {
  Nuntă: {
    title: "Wedding",
    summary: "A multi-course celebration menu, draught beer and wine open bar, and essential decorations.",
    includes: ["Choice of starters and roasts", "Hanu’ Berarilor draught beer and wine selection", "Dedicated event coordination"],
  },
  Botez: {
    title: "Christening",
    summary: "A warm family atmosphere, adaptable menu and options for children.",
    includes: ["Traditional menu and dessert", "Soft drinks and beer package", "Dining room or terrace"],
  },
  Corporate: {
    title: "Corporate",
    summary: "Team dinners, launches or conferences, with company invoicing and technical support.",
    includes: ["Buffet or à la carte menu", "Company invoice and tailored proposal", "Convenient central locations"],
  },
  Aniversare: {
    title: "Celebration",
    summary: "Brewery platters, live music at selected locations and a celebration cake.",
    includes: ["Meat platters and beer pairings", "Group booking", "Vegetarian options"],
  },
};

const EVENT_TYPE_LABEL_EN: Partial<Record<EventType, string>> = {
  "Majorat": "18th Birthday",
  "Zi de naștere": "Birthday",
  "Cununie": "Civil ceremony",
  "Alt tip": "Other",
};

function getEventTypeLabel(type: EventType, isEn: boolean): string {
  if (!isEn) return type;
  return EVENT_PACKAGE_EN[type]?.title ?? EVENT_TYPE_LABEL_EN[type] ?? type;
}

export default function EventsPage({ initialEventType = "Corporate" }: { initialEventType?: EventType }) {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const numberLocale = isEn ? "en-GB" : "ro-RO";
  const [eventType, setEventType] = useState<EventType>(initialEventType);
  const [locationId, setLocationId] = useState<LocationId>("uranus");
  const [guestsInput, setGuestsInput] = useState<string>("45");
  const [winterMomentsActive, setWinterMomentsActive] = useState<boolean>(true);
  const parsedGuests = Number.parseInt(guestsInput, 10);

  const selectedPackage = useMemo(
    () => EVENT_PACKAGES.find((p) => p.type === eventType) ?? EVENT_PACKAGES[0],
    [eventType]
  );

  const selectedLocation = useMemo(
    () => LOCATIONS.find((l) => l.id === locationId) ?? LOCATIONS[0],
    [locationId]
  );
  const guests = Number.isFinite(parsedGuests)
    ? Math.min(parsedGuests, selectedLocation.capacityEvents)
    : 0;

  const qualifiesForWinterMoments = winterMomentsActive && guests >= 30;
  const discountRate = qualifiesForWinterMoments ? 0.1 : 0;
  const depositRate = qualifiesForWinterMoments ? 0.2 : 0.3;

  const calculation = useMemo(() => {
    const grossTotal = guests * selectedPackage.basePricePerGuest;
    const discountAmount = Math.round(grossTotal * discountRate);
    const netTotal = grossTotal - discountAmount;
    const depositAmount = Math.round(netTotal * depositRate);
    const pricePerGuestNet =
      guests > 0 ? Math.round(netTotal / guests) : selectedPackage.basePricePerGuest;

    return {
      grossTotal,
      discountAmount,
      netTotal,
      depositAmount,
      pricePerGuestNet,
    };
  }, [guests, selectedPackage.basePricePerGuest, discountRate, depositRate]);

  return (
    <>
      <PageHero
        eyebrow={isEn ? "Events & hospitality · Bucharest & Cluj-Napoca" : "Evenimente & ospitalitate · București & Cluj-Napoca"}
        title={isEn ? "Meaningful events at the Han" : "Evenimente cu caracter la Han"}
        description={isEn ? "Weddings, christenings, corporate dinners and celebrations in historic buildings. Estimate your budget and explore the Winter Moments 2027 offer." : "Nunți, botezuri, cine corporate și aniversări în clădiri cu istorie. Estimează bugetul și verifică oferta Winter Moments 2027."}
        actions={<>
          <Link
            href={localePath(locale, "/restaurante")}
            className="inline-flex min-h-11 items-center rounded-full border border-white/35 px-5 text-xs font-semibold text-white transition hover:border-amber-300 hover:text-amber-200 motion-reduce:transition-none"
          >
            {isEn ? "Venue capacities" : "Capacități pe locație"}
          </Link>
          <Link
            href={localePath(locale, "/rezervari")}
            className="inline-flex min-h-11 items-center rounded-full bg-amber-500 px-5 text-xs font-bold uppercase tracking-wider text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none"
          >
            {isEn ? "Book a table" : "Rezervă o masă mică"}
          </Link>
        </>}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

      <section aria-label={isEn ? "Event types" : "Tipuri de evenimente"} className="mb-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {EVENT_PACKAGES.map((pkg) => {
          const isSelected = pkg.type === eventType;
          const packageCopy = isEn ? EVENT_PACKAGE_EN[pkg.type] : undefined;
          return (
            <button
              key={pkg.type}
              type="button"
              onClick={() => setEventType(pkg.type)}
              className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors ${
                isSelected
                  ? "border-amber-500 bg-[#12261E] text-[#FAF7F2] shadow-sm"
                  : "border-[#12261E]/15 bg-white text-[#12261E] hover:border-amber-500/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-xl font-semibold">{packageCopy?.title ?? pkg.type}</h2>
                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      isSelected ? "bg-amber-500 text-[#12261E]" : "bg-[#FAF7F2] text-amber-800"
                    }`}
                  >
                    {isEn ? `from ${pkg.basePricePerGuest} lei` : `de la ${pkg.basePricePerGuest} lei`}
                  </span>
                </div>
                <p
                  className={`mt-2.5 text-xs leading-relaxed ${
                    isSelected ? "text-[#FAF7F2]/80" : "text-[#12261E]/75"
                  }`}
                >
                  {packageCopy?.summary ?? pkg.summary}
                </p>
              </div>

              <ul
                className={`mt-4 space-y-1.5 border-t pt-3 text-xs ${
                  isSelected
                    ? "border-white/15 text-amber-200/90"
                    : "border-[#12261E]/10 text-[#12261E]/75"
                }`}
              >
                {(packageCopy?.includes ?? pkg.includes).map((inc) => (
                  <li key={inc}>• {inc}</li>
                ))}
              </ul>
            </button>
          );
        })}
      </section>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <section
          aria-labelledby="winter-calc-heading"
          className="rounded-2xl border border-[#12261E]/15 bg-white p-6 shadow-sm lg:col-span-7 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#12261E]/10 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
                {isEn ? "Estimated cost" : "Calculator estimativ"}
              </p>
              <h2
                id="winter-calc-heading"
                className="mt-1 font-serif text-2xl font-semibold text-[#12261E]"
              >
                Winter Moments 2027
              </h2>
            </div>
            <span className="rounded-lg bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-900">
              {isEn ? "Jan–Feb 2027 · Min. 30 guests" : "Ian–Feb 2027 · Min. 30 inv."}
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="event-location"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
                >
                  {isEn ? "Preferred location" : "Locație dorită"}
                </label>
                <select
                  id="event-location"
                  value={locationId}
                  onChange={(e) => {
                    const nextLocation = LOCATIONS.find((location) => location.id === e.target.value);
                    if (!nextLocation) return;
                    setLocationId(nextLocation.id);
                    const parsed = Number.parseInt(guestsInput, 10);
                    if (Number.isFinite(parsed)) {
                      setGuestsInput(String(Math.min(parsed, nextLocation.capacityEvents)));
                    }
                  }}
                  className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#12261E]"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.shortName} (max. {loc.capacityEvents} {isEn ? "guests" : "inv."})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="event-guests"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
                >
                  {isEn ? "Estimated number of guests" : "Număr estimat de invitați"}
                </label>
                <input
                  id="event-guests"
                  type="number"
                  min={15}
                  max={selectedLocation.capacityEvents}
                  value={guestsInput}
                  onChange={(e) => setGuestsInput(e.target.value)}
                  onBlur={() => {
                    const parsed = Number.parseInt(guestsInput, 10);
                    const clampedGuests = Number.isFinite(parsed)
                      ? Math.min(selectedLocation.capacityEvents, Math.max(15, parsed))
                      : Math.min(30, selectedLocation.capacityEvents);
                    setGuestsInput(String(clampedGuests));
                  }}
                  className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#12261E]"
                />
                <div className="mt-3 flex items-center gap-3">
                  <input type="range" min={15} max={selectedLocation.capacityEvents} step={1} value={Math.min(selectedLocation.capacityEvents, Math.max(15, guests || 15))} aria-label={isEn ? "Adjust guest count" : "Ajustează numărul de invitați"} onChange={(e) => setGuestsInput(e.target.value)} className="h-2 min-w-0 flex-1 cursor-pointer accent-amber-600" />
                  <output className="min-w-20 text-right text-xs font-semibold tabular-nums text-[#12261E]/65">{Math.min(selectedLocation.capacityEvents, Math.max(15, guests || 15))} / {selectedLocation.capacityEvents}</output>
                </div>
                <div className="mt-3 flex flex-wrap gap-2" aria-label={isEn ? "Choose a guest count" : "Alege rapid numărul de invitați"}>
                  {[30, 50, 100, 150].map((preset) => (
                    <button key={preset} type="button" disabled={preset > selectedLocation.capacityEvents} aria-pressed={guests === preset} onClick={() => setGuestsInput(String(preset))} className={`min-h-9 rounded-full border px-3 text-xs font-semibold transition-colors motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-35 ${guests === preset ? "border-[#12261E] bg-[#12261E] text-amber-300" : "border-[#12261E]/15 text-[#12261E]/70 hover:border-amber-600"}`}>{preset} {isEn ? "guests" : "invitați"}</button>
                  ))}
                </div>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-500/30 bg-[#FAF7F2] p-4">
              <input
                type="checkbox"
                checked={winterMomentsActive}
                onChange={(e) => setWinterMomentsActive(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#12261E]"
              />
              <span className="text-xs leading-relaxed text-[#12261E]">
                <strong className="block text-sm">
                  {isEn ? "Apply the Winter Moments 2027 offer" : "Aplică oferta Winter Moments 2027"}
                </strong>
                {isEn
                  ? "Save 10% on the event menu (food and drinks) and pay a reduced 20% deposit instead of 30% for events in January–February 2027 (30 guests minimum)."
                  : <>Reducere 10% la meniul de eveniment (food &amp; drinks) și avans redus de la 30% la 20% pentru evenimente în ianuarie–februarie 2027 (minim 30 persoane).</>}
              </span>
            </label>

            {winterMomentsActive && guests < 30 && (
              <p className="rounded-xl border border-amber-400/50 bg-amber-50 px-4 py-2.5 text-xs text-amber-950">
                {isEn
                  ? <>The Winter Moments 2027 offer applies to events with at least <strong>30 guests</strong>. The estimate currently uses the standard rate.</>
                  : <>Oferta Winter Moments 2027 se aplică de la <strong>30 de invitați</strong>. Momentan calculăm la tariful standard.</>}
              </p>
            )}

            <div className="rounded-2xl bg-[#12261E] p-6 text-[#FAF7F2]">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wider text-amber-300/80">
                    {isEn ? "Estimated total (after offer)" : "Total estimat (după ofertă)"}
                  </p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-amber-300">
                    {calculation.netTotal.toLocaleString(numberLocale)} lei
                  </p>
                  <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
                    ~{calculation.pricePerGuestNet} lei / {isEn ? "guest" : "invitat"} · {getEventTypeLabel(eventType, isEn)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#1B382C] p-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#FAF7F2]/75">{isEn ? "Standard subtotal:" : "Subtotal standard:"}</span>
                    <span>{calculation.grossTotal.toLocaleString(numberLocale)} lei</span>
                  </div>
                  <div className="mt-1.5 flex justify-between text-amber-300">
                    <span>{isEn ? "Discount" : "Reducere"} ({Math.round(discountRate * 100)}%):</span>
                    <span>-{calculation.discountAmount.toLocaleString(numberLocale)} lei</span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-white/10 pt-2 font-semibold text-white">
                    <span>{isEn ? "Estimated deposit" : "Avans estimat"} ({Math.round(depositRate * 100)}%):</span>
                    <span>{calculation.depositAmount.toLocaleString(numberLocale)} lei</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
                <span className="text-[#FAF7F2]/75">
                  {isEn ? "Location:" : "Locație:"} <strong>{selectedLocation.name}</strong>
                </span>
                {selectedLocation.eventManager ? (
                  <a
                    href={`mailto:${selectedLocation.eventManager.email}?subject=${encodeURIComponent(
                      `${isEn ? "Event inquiry" : "Cerere ofertă"} ${getEventTypeLabel(eventType, isEn)} - ${selectedLocation.shortName} (${guests} ${isEn ? "guests" : "inv."})`
                    )}`}
                    className="rounded-full bg-amber-500 px-5 py-2.5 font-semibold text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none"
                  >
                    {isEn ? "Request a quote by email" : "Cere ofertă pe email"}
                  </a>
                ) : (
                  <a
                    href={`mailto:${selectedLocation.email}?subject=${encodeURIComponent(
                      `${isEn ? "Event inquiry" : "Cerere ofertă"} ${getEventTypeLabel(eventType, isEn)} - ${selectedLocation.shortName}`
                    )}`}
                    className="rounded-full bg-amber-500 px-5 py-2.5 font-semibold text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none"
                  >
                    {isEn ? "Contact the location" : "Contactează locația"}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#12261E]/15 bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-[#12261E]">
              {isEn ? "Event coordinators" : "Coordonatori evenimente"}
            </h2>
            <p className="mt-1 text-xs text-[#12261E]/70">
              {isEn ? "Contact each venue’s team directly about availability and menus." : "Discută direct cu echipa fiecărei case pentru disponibilitate și meniuri."}
            </p>

            <ul className="mt-4 space-y-3">
              {LOCATIONS.map((loc) => (
                <li
                  key={loc.id}
                  className="rounded-xl border border-[#12261E]/10 bg-[#FAF7F2] p-4 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#12261E]">{loc.shortName}</span>
                    <span className="text-[#12261E]/65">{isEn ? "max." : "max."} {loc.capacityEvents} {isEn ? "guests" : "inv."}</span>
                  </div>
                  {loc.eventManager ? (
                    <div className="mt-1.5 space-y-0.5 text-[#12261E]/80">
                      <p className="font-medium text-amber-900">
                        {loc.eventManager.name}
                      </p>
                      <p>
                        <a
                          href={`tel:${loc.eventManager.phone.replace(/\s+/g, "")}`}
                          className="hover:underline"
                        >
                          {loc.eventManager.phone}
                        </a>
                      </p>
                      <p>
                        <a
                          href={`mailto:${loc.eventManager.email}`}
                          className="underline decoration-amber-600/50"
                        >
                          {loc.eventManager.email}
                        </a>
                      </p>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-[#12261E]/75">
                      {isEn ? "For inquiries, email " : "Solicitări prin "}
                      <a href={`mailto:${loc.email}`} className="underline">
                        {loc.email}
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <section id="solicitare-oferta" className="mt-12 scroll-mt-24" aria-label={isEn ? "Event inquiry form" : "Formular solicitare ofertă"}>
        <EventInquiryForm initialType={eventType} selectedType={eventType} onTypeChange={setEventType} />
      </section>
      </div>
    </>
  );
}
