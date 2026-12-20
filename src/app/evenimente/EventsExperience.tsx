"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LOCATIONS, type LocationId } from "@/data/locations";
import { PageHero } from "@/components/ui/PageHero";
import { EventInquiryForm } from "@/components/events/EventInquiryForm";

type EventType = "Nuntă" | "Botez" | "Corporate" | "Aniversare";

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

export default function EventsPage({ initialEventType = "Corporate" }: { initialEventType?: EventType }) {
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
        eyebrow="Evenimente & ospitalitate · București & Cluj-Napoca"
        title="Evenimente cu caracter la Han"
        description="Nunți, botezuri, cine corporate și aniversări în clădiri cu istorie. Estimează bugetul și verifică oferta Winter Moments 2027."
        actions={<>
          <Link
            href="/restaurante"
            className="inline-flex min-h-11 items-center rounded-full border border-white/35 px-5 text-xs font-semibold text-white transition hover:border-amber-300 hover:text-amber-200 motion-reduce:transition-none"
          >
            Capacități pe locație
          </Link>
          <Link
            href="/rezervari"
            className="inline-flex min-h-11 items-center rounded-full bg-amber-500 px-5 text-xs font-bold uppercase tracking-wider text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none"
          >
            Rezervă o masă mică
          </Link>
        </>}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

      {/* Pachete */}
      <section aria-label="Tipuri de evenimente" className="mb-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {EVENT_PACKAGES.map((pkg) => {
          const isSelected = pkg.type === eventType;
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
                  <h2 className="font-serif text-xl font-semibold">{pkg.type}</h2>
                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      isSelected ? "bg-amber-500 text-[#12261E]" : "bg-[#FAF7F2] text-amber-800"
                    }`}
                  >
                    de la {pkg.basePricePerGuest} lei
                  </span>
                </div>
                <p
                  className={`mt-2.5 text-xs leading-relaxed ${
                    isSelected ? "text-[#FAF7F2]/80" : "text-[#12261E]/75"
                  }`}
                >
                  {pkg.summary}
                </p>
              </div>

              <ul
                className={`mt-4 space-y-1.5 border-t pt-3 text-xs ${
                  isSelected
                    ? "border-white/15 text-amber-200/90"
                    : "border-[#12261E]/10 text-[#12261E]/75"
                }`}
              >
                {pkg.includes.map((inc) => (
                  <li key={inc}>• {inc}</li>
                ))}
              </ul>
            </button>
          );
        })}
      </section>

      {/* Calculator Winter Moments 2027 + Contacte Event Manager */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <section
          aria-labelledby="winter-calc-heading"
          className="rounded-2xl border border-[#12261E]/15 bg-white p-6 shadow-sm lg:col-span-7 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#12261E]/10 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
                Calculator estimativ
              </p>
              <h2
                id="winter-calc-heading"
                className="mt-1 font-serif text-2xl font-semibold text-[#12261E]"
              >
                Winter Moments 2027
              </h2>
            </div>
            <span className="rounded-lg bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-900">
              Ian–Feb 2027 · Min. 30 inv.
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="event-location"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
                >
                  Locație dorită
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
                      {loc.shortName} (max. {loc.capacityEvents} inv.)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="event-guests"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
                >
                  Număr estimat de invitați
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
                  <input type="range" min={15} max={selectedLocation.capacityEvents} step={1} value={Math.min(selectedLocation.capacityEvents, Math.max(15, guests || 15))} aria-label="Ajustează numărul de invitați" onChange={(e) => setGuestsInput(e.target.value)} className="h-2 min-w-0 flex-1 cursor-pointer accent-amber-600" />
                  <output className="min-w-20 text-right text-xs font-semibold tabular-nums text-[#12261E]/65">{Math.min(selectedLocation.capacityEvents, Math.max(15, guests || 15))} / {selectedLocation.capacityEvents}</output>
                </div>
                <div className="mt-3 flex flex-wrap gap-2" aria-label="Alege rapid numărul de invitați">
                  {[30, 50, 100, 150].map((preset) => (
                    <button key={preset} type="button" disabled={preset > selectedLocation.capacityEvents} aria-pressed={guests === preset} onClick={() => setGuestsInput(String(preset))} className={`min-h-9 rounded-full border px-3 text-xs font-semibold transition-colors motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-35 ${guests === preset ? "border-[#12261E] bg-[#12261E] text-amber-300" : "border-[#12261E]/15 text-[#12261E]/70 hover:border-amber-600"}`}>{preset} invitați</button>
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
                  Aplică oferta Winter Moments 2027
                </strong>
                Reducere 10% la meniul de eveniment (food &amp; drinks) și avans redus de la
                30% la 20% pentru evenimente în ianuarie–februarie 2027 (minim 30 persoane).
              </span>
            </label>

            {winterMomentsActive && guests < 30 && (
              <p className="rounded-xl border border-amber-400/50 bg-amber-50 px-4 py-2.5 text-xs text-amber-950">
                Oferta Winter Moments 2027 se aplică de la <strong>30 de invitați</strong>.
                Momentan calculăm la tariful standard.
              </p>
            )}

            {/* Rezultat */}
            <div className="rounded-2xl bg-[#12261E] p-6 text-[#FAF7F2]">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wider text-amber-300/80">
                    Total estimat (după ofertă)
                  </p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-amber-300">
                    {calculation.netTotal.toLocaleString("ro-RO")} lei
                  </p>
                  <p className="mt-0.5 text-xs text-[#FAF7F2]/70">
                    ~{calculation.pricePerGuestNet} lei / invitat · {eventType}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#1B382C] p-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#FAF7F2]/75">Subtotal standard:</span>
                    <span>{calculation.grossTotal.toLocaleString("ro-RO")} lei</span>
                  </div>
                  <div className="mt-1.5 flex justify-between text-amber-300">
                    <span>Reducere ({Math.round(discountRate * 100)}%):</span>
                    <span>-{calculation.discountAmount.toLocaleString("ro-RO")} lei</span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-white/10 pt-2 font-semibold text-white">
                    <span>Avans estimat ({Math.round(depositRate * 100)}%):</span>
                    <span>{calculation.depositAmount.toLocaleString("ro-RO")} lei</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
                <span className="text-[#FAF7F2]/75">
                  Locație: <strong>{selectedLocation.name}</strong>
                </span>
                {selectedLocation.eventManager ? (
                  <a
                    href={`mailto:${selectedLocation.eventManager.email}?subject=${encodeURIComponent(
                      `Cerere ofertă ${eventType} - ${selectedLocation.shortName} (${guests} inv.)`
                    )}`}
                    className="rounded-full bg-amber-500 px-5 py-2.5 font-semibold text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none"
                  >
                    Cere ofertă pe email
                  </a>
                ) : (
                  <a
                    href={`mailto:${selectedLocation.email}?subject=${encodeURIComponent(
                      `Cerere ofertă ${eventType} - ${selectedLocation.shortName}`
                    )}`}
                    className="rounded-full bg-amber-500 px-5 py-2.5 font-semibold text-[#12261E] transition hover:bg-amber-400 motion-reduce:transition-none"
                  >
                    Contactează locația
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Event Managers */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#12261E]/15 bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-[#12261E]">
              Coordonatori evenimente
            </h2>
            <p className="mt-1 text-xs text-[#12261E]/70">
              Discută direct cu echipa fiecărei case pentru disponibilitate și meniuri.
            </p>

            <ul className="mt-4 space-y-3">
              {LOCATIONS.map((loc) => (
                <li
                  key={loc.id}
                  className="rounded-xl border border-[#12261E]/10 bg-[#FAF7F2] p-4 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#12261E]">{loc.shortName}</span>
                    <span className="text-[#12261E]/65">max. {loc.capacityEvents} inv.</span>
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
                      Solicitări prin{" "}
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
      <section id="solicitare-oferta" className="mt-12 scroll-mt-24" aria-label="Formular solicitare ofertă">
        <EventInquiryForm initialType={eventType === "Botez" || eventType === "Corporate" ? eventType : "Nuntă"} />
      </section>
      </div>
    </>
  );
}
