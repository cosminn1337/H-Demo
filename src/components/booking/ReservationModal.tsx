"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  LOCATIONS,
  getLocationById,
  type DiningZone,
  type LocationId,
} from "@/data/locations";
import {
  getHolidayInfoForDate,
  validateReservationInput,
} from "@/lib/validation";

interface ReservationModalProps {
  initialLocationId?: LocationId;
  onClose?: () => void;
  compact?: boolean;
}

const DEFAULT_DATE = "2026-12-27";

export function ReservationModal({
  initialLocationId = "uranus",
  onClose,
  compact = false,
}: ReservationModalProps) {
  const [locationId, setLocationId] = useState<LocationId>(initialLocationId);
  const [date, setDate] = useState<string>(DEFAULT_DATE);
  const [time, setTime] = useState<string>(() => getLocationById(initialLocationId).hours.open);
  const [guests, setGuests] = useState<number>(4);
  const [zone, setZone] = useState<DiningZone>("Salon");
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState<boolean>(false);

  const location = useMemo(() => getLocationById(locationId), [locationId]);

  const activeZone: DiningZone = location.zones.includes(zone)
    ? zone
    : location.zones[0];

  const holidayInfo = useMemo(
    () => getHolidayInfoForDate(date, location),
    [date, location]
  );

  const validation = useMemo(
    () =>
      validateReservationInput({
        location,
        date,
        time,
        guests,
        email,
        phone,
      }),
    [location, date, time, guests, email, phone]
  );

  const handleLocationChange = (nextId: LocationId) => {
    const nextLoc = getLocationById(nextId);
    setLocationId(nextId);
    setSubmitted(false);
    if (!nextLoc.zones.includes(zone)) {
      setZone(nextLoc.zones[0]);
    }
    if (time < nextLoc.hours.open) {
      setTime(nextLoc.hours.open);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttemptedSubmit(true);

    if (!validation.valid || validation.shouldRedirectToEvents) {
      return;
    }

    setSubmitted(true);
  };

  return (
    <div
      className={`rounded-2xl border border-[#12261E]/15 bg-white shadow-sm ${
        compact ? "p-5" : "p-6 sm:p-8"
      }`}
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#12261E]/10 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            Rezervare validată pe locație
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#12261E]">
            {location.shortName} · {location.city}
          </h2>
          <p className="mt-1 text-xs text-[#12261E]/70">
            Program obișnuit: {location.hours.display} · Tel:{" "}
            <a
              href={`tel:${location.phone.replace(/\s+/g, "")}`}
              className="font-semibold text-[#12261E] underline decoration-amber-500/60"
            >
              {location.phone}
            </a>
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Închide formularul de rezervare"
            className="rounded-lg border border-[#12261E]/20 px-3 py-1.5 text-xs font-semibold text-[#12261E] hover:bg-[#FAF7F2]"
          >
            Închide
          </button>
        )}
      </div>

      {/* Alertă program de sărbători */}
      {holidayInfo && (
        <div
          className={`mt-5 rounded-xl border px-4 py-3 text-xs ${
            holidayInfo.isClosed
              ? "border-red-300 bg-red-50 text-red-900"
              : "border-amber-400/50 bg-amber-50 text-amber-950"
          }`}
        >
          <strong>Program special ({holidayInfo.label}):</strong>{" "}
          {holidayInfo.hours}.
        </div>
      )}

      {/* Redirecționare automată pentru grupuri mari */}
      {validation.shouldRedirectToEvents && (
        <div className="mt-5 rounded-xl border border-amber-500/40 bg-[#12261E] p-4 text-xs text-[#FAF7F2]">
          <p className="font-semibold text-amber-300">
            Grup de {guests} persoane — recomandăm fluxul de Evenimente
          </p>
          <p className="mt-1 text-[#FAF7F2]/80">
            Pentru mese mari (15+ oaspeți), poți beneficia de meniuri dedicate și
            oferte sezoniere precum Winter Moments 2027.
          </p>
          <Link
            href="/evenimente"
            className="mt-3 inline-block rounded-lg bg-amber-500 px-3.5 py-2 font-semibold text-[#12261E] hover:bg-amber-400"
          >
            Mergi la Evenimente &amp; Oferte
          </Link>
        </div>
      )}

      {/* Confirmare */}
      {submitted && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-emerald-700/30 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <p className="font-semibold">
            Cererea de rezervare a fost pregătită (prototip).
          </p>
          <p className="mt-1 text-xs text-emerald-900/85">
            {location.name} · {date} la {time} · {guests} persoane · Zona{" "}
            {activeZone}
            {fullName ? ` · Pe numele ${fullName}` : ""}.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setAttemptedSubmit(false);
            }}
            className="mt-3 rounded-lg bg-[#12261E] px-3 py-1.5 text-xs font-semibold text-amber-300"
          >
            Modifică rezervarea
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Locație */}
        <div>
          <label
            htmlFor="res-location"
            className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
          >
            Alege locația
          </label>
          <select
            id="res-location"
            value={locationId}
            onChange={(e) => handleLocationChange(e.target.value as LocationId)}
            className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.shortName} ({loc.city}) — {loc.hours.open}–{loc.hours.close}
              </option>
            ))}
          </select>
        </div>

        {/* Dată, Ora, Persoane */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="res-date"
              className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
            >
              Data
            </label>
            <input
              id="res-date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setSubmitted(false);
              }}
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="res-time"
              className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
            >
              Ora ({location.hours.open}–{location.hours.close})
            </label>
            <input
              id="res-time"
              type="time"
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                setSubmitted(false);
              }}
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="res-guests"
              className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
            >
              Persoane
            </label>
            <input
              id="res-guests"
              type="number"
              min={1}
              max={60}
              value={guests}
              onChange={(e) => {
                const parsed = Number.parseInt(e.target.value, 10);
                setGuests(Number.isNaN(parsed) ? 1 : parsed);
                setSubmitted(false);
              }}
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Zonă */}
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80">
            Zonă preferată
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {location.zones.map((availableZone) => {
              const selected = activeZone === availableZone;
              return (
                <button
                  key={availableZone}
                  type="button"
                  onClick={() => setZone(availableZone)}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    selected
                      ? "border-[#12261E] bg-[#12261E] text-amber-300"
                      : "border-[#12261E]/20 bg-[#FAF7F2] text-[#12261E] hover:border-amber-600"
                  }`}
                >
                  {availableZone}
                </button>
              );
            })}
          </div>
        </div>

        {/* Date de contact */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="res-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
            >
              Nume complet
            </label>
            <input
              id="res-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="ex: Andrei Popescu"
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="res-phone"
              className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
            >
              Telefon
            </label>
            <input
              id="res-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="07xx xxx xxx"
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="res-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
            >
              Email
            </label>
            <input
              id="res-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nume@exemplu.ro"
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Note */}
        <div>
          <label
            htmlFor="res-notes"
            className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
          >
            Preferințe / Note pentru masă (opțional)
          </label>
          <textarea
            id="res-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="ex: scaun copil, alergii, platou pregătit la sosire..."
            className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
          />
        </div>

        {/* Erori de validare */}
        {!validation.valid && (attemptedSubmit || validation.errors.length > 0) && (
          <ul
            role="alert"
            className="space-y-1 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900"
          >
            {validation.errors.map((err) => (
              <li key={err}>• {err}</li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#12261E]/65">
            Email direct locație: {location.email}
          </p>
          <button
            type="submit"
            disabled={!validation.valid || validation.shouldRedirectToEvents}
            className="rounded-xl bg-[#12261E] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-amber-300 hover:bg-[#1B382C] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Trimite rezervarea
          </button>
        </div>
      </form>
    </div>
  );
}
