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
  getHoursForDate,
  getHolidayInfoForDate,
  validateReservationInput,
} from "@/lib/validation";
import { Icon } from "@/components/ui/Icon";
import { EmailComposeOptions } from "@/components/events/EmailComposeOptions";
import { hasArtisticPerformance } from "@/data/artistic-program";

interface ReservationModalProps {
  initialLocationId?: LocationId;
  initialDate?: string;
  initialTime?: string;
  initialGuests?: number;
  minimumDate: string;
  initialNotes?: string;
  onClose?: () => void;
  compact?: boolean;
}

const PREFERRED_TIME_CHOICES = ["12:00", "13:30", "18:30", "19:30", "20:00"];

export function ReservationModal({
  minimumDate,
  initialLocationId = "uranus",
  initialDate = minimumDate,
  initialTime,
  initialGuests = 4,
  initialNotes = "",
  onClose,
  compact = false,
}: ReservationModalProps) {
  const [locationId, setLocationId] = useState<LocationId>(initialLocationId);
  const [date, setDate] = useState<string>(initialDate);
  const [time, setTime] = useState<string>(() => {
    const location = getLocationById(initialLocationId);
    const hours = getHoursForDate(initialDate, location) ?? location.hours;
    return initialTime && initialTime >= hours.open && initialTime < hours.close ? initialTime : hours.open;
  });
  const [customTimeOpen, setCustomTimeOpen] = useState<boolean>(false);
  const [guestsInput, setGuestsInput] = useState<string>(String(initialGuests));
  const [zone, setZone] = useState<DiningZone>("Salon");
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>(initialNotes);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [showEmailOptions, setShowEmailOptions] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState<boolean>(false);
  const [copyStatus, setCopyStatus] = useState<string>("");

  const parsedGuests = Number.parseInt(guestsInput, 10);
  const guests = Number.isFinite(parsedGuests) ? parsedGuests : 0;

  const location = useMemo(() => getLocationById(locationId), [locationId]);

  const activeZone: DiningZone = location.zones.includes(zone)
    ? zone
    : location.zones[0];

  const holidayInfo = useMemo(
    () => getHolidayInfoForDate(date, location),
    [date, location]
  );
  const serviceHours = getHoursForDate(date, location) ?? location.hours;
  const suggestedTimes = [...new Set([serviceHours.open, ...PREFERRED_TIME_CHOICES, time])]
    .filter((suggestedTime) => suggestedTime >= serviceHours.open && suggestedTime <= serviceHours.close && suggestedTime !== "24:00")
    .sort();

  const validation = useMemo(
    () =>
      validateReservationInput({
        location,
        date,
        time,
        guests,
        fullName,
        email,
        phone,
        todayIso: minimumDate,
      }),
    [location, date, time, guests, fullName, email, phone, minimumDate]
  );

  const emailSubject = `Cerere rezervare · ${location.shortName} · ${date} ${time}`;
  const emailBody = useMemo(() => [
      `Nume: ${fullName.trim()}`,
      `Locație: ${location.name}`,
      `Data: ${date}`,
      `Ora: ${time}`,
      `Număr persoane: ${guests}`,
      `Zonă preferată: ${activeZone}`,
      `Telefon: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      notes.trim() ? `Note: ${notes.trim()}` : "",
    ].filter(Boolean).join("\n"), [location, date, time, fullName, guests, activeZone, phone, email, notes]);
  const mailtoHref = `mailto:${location.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(`Către: ${location.email}\nSubiect: ${emailSubject}\n\n${emailBody}`);
      setCopyStatus("Cererea a fost copiată. O poți lipi într-un mesaj către locație.");
    } catch {
      setCopyStatus("Copierea automată nu este disponibilă. Selectează și copiază detaliile de mai jos.");
    }
  };

  const handleLocationChange = (nextId: LocationId) => {
    const nextLoc = getLocationById(nextId);
    setLocationId(nextId);
    setSubmitted(false);
    setAttemptedSubmit(false);
    if (!nextLoc.zones.includes(zone)) {
      setZone(nextLoc.zones[0]);
    }
    const nextHours = getHoursForDate(date, nextLoc) ?? nextLoc.hours;
    if (time < nextHours.open || time > nextHours.close) {
      setTime(nextHours.open);
    }
  };

  const handleDateChange = (nextDate: string) => {
    const nextHours = getHoursForDate(nextDate, location) ?? location.hours;
    setDate(nextDate);
    setSubmitted(false);
    setAttemptedSubmit(false);
    if (time < nextHours.open || time > nextHours.close) {
      setTime(nextHours.open);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (holidayInfo?.isClosed) return;
    setAttemptedSubmit(true);

    if (!validation.valid || validation.shouldRedirectToEvents) {
      return;
    }

    setCopyStatus("");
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
            {holidayInfo
              ? `Program special (${holidayInfo.label}): ${holidayInfo.hours}`
              : `Program în această zi: ${serviceHours.open}–${serviceHours.close}`} · Tel:{" "}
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
            className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-amber-500 px-4 py-2 font-semibold text-[#12261E] hover:bg-amber-400"
          >
            Mergi la Evenimente &amp; Oferte
          </Link>
        </div>
      )}

      {/* Confirmare */}
      {submitted && (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-[#12261E]/15 bg-[#FAF7F2] p-6 text-sm text-[#12261E] shadow-sm"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#12261E] text-xs font-bold text-amber-300">
              ✓
            </span>
            <div>
              <p className="font-serif text-lg font-semibold text-[#12261E]">
                Cererea pentru {location.shortName} este pregătită
              </p>
              <p className="mt-0.5 text-xs text-[#12261E]/70">
                Alege cum vrei să o trimiți. Rezervarea se confirmă după răspunsul locației.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-2 rounded-xl border border-[#12261E]/10 bg-white p-4 text-xs sm:grid-cols-2">
            <div><span className="text-[#12261E]/55">Locație:</span> <span className="font-semibold">{location.name}</span></div>
            <div><span className="text-[#12261E]/55">Data & ora:</span> <span className="font-semibold">{date} · {time}</span></div>
            <div><span className="text-[#12261E]/55">Persoane:</span> <span className="font-semibold">{guests} · Zona {activeZone}</span></div>
            {fullName && <div><span className="text-[#12261E]/55">Pe numele:</span> <span className="font-semibold">{fullName}</span></div>}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowEmailOptions((prev) => !prev)}
              className="inline-flex min-h-11 items-center rounded-full bg-[#12261E] px-5 py-2.5 text-xs font-semibold text-amber-300 transition hover:bg-[#1B382C]"
            >
              Deschide aplicația de email
            </button>
            <button
              type="button"
              onClick={copyRequest}
              className="inline-flex min-h-11 items-center rounded-full border border-[#12261E]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50"
            >
              Copiază cererea
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setAttemptedSubmit(false);
              }}
              className="ml-auto text-xs font-semibold text-[#12261E]/65 underline underline-offset-4 hover:text-[#12261E]"
            >
              Modifică rezervarea
            </button>
          </div>

          {copyStatus && <p role="status" className="mt-3 text-xs font-medium text-emerald-800">{copyStatus}</p>}

          {showEmailOptions && (
            <EmailComposeOptions
              to={location.email}
              subject={emailSubject}
              body={emailBody}
              onClose={() => setShowEmailOptions(false)}
            />
          )}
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
              required
          >
            {LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.shortName} ({loc.city}) — {loc.hours.open}–{loc.hours.close}
              </option>
            ))}
          </select>
        </div>

        {/* Dată, Ora, Persoane */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
              min={minimumDate}
              required
              onChange={(e) => {
                handleDateChange(e.target.value);
              }}
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80"
            >
              Ora preferată
            </label>
            {holidayInfo?.isClosed ? (
              <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-900">Restaurant închis în această zi</p>
            ) : (
              <>
                <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Alege o oră preferată">
                  {suggestedTimes.map((suggestedTime) => (
                    <button key={suggestedTime} type="button" aria-pressed={time === suggestedTime} onClick={() => { setTime(suggestedTime); setSubmitted(false); }} className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors motion-reduce:transition-none ${time === suggestedTime ? "border-[#12261E] bg-[#12261E] text-amber-300" : "border-[#12261E]/15 bg-[#FAF7F2] text-[#12261E]/75 hover:border-amber-600"}`}>
                      {hasArtisticPerformance(locationId, date, suggestedTime) ? <Icon name="music" size={13} /> : <Icon name="clock" size={13} />}{suggestedTime}
                    </button>
                  ))}
                  <button type="button" aria-expanded={customTimeOpen} aria-controls="res-time" onClick={() => setCustomTimeOpen((open) => !open)} className="min-h-10 rounded-full border border-dashed border-[#12261E]/25 bg-white px-3 text-xs text-[#12261E]/70 transition hover:border-amber-600 hover:text-[#12261E] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100">{customTimeOpen ? "Închide" : "Altă oră"}</button>
                  {customTimeOpen && <><label className="sr-only" htmlFor="res-time">Alege o altă oră</label><input id="res-time" type="time" value={time} required min={serviceHours.open} max={serviceHours.close === "24:00" ? "23:59" : serviceHours.close} onChange={(e) => { setTime(e.target.value); setSubmitted(false); }} className="min-h-10 rounded-full border border-[#12261E]/15 bg-white px-3 text-xs text-[#12261E] focus:border-amber-600 focus:outline-none" /></>}
                </div>
                <p className="mt-2 text-[11px] leading-5 text-[#12261E]/55">Intervalul preferat este confirmat de restaurant după trimiterea solicitării.</p>
              </>
            )}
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
              value={guestsInput}
              onChange={(e) => {
                setGuestsInput(e.target.value);
                setSubmitted(false);
              }}
              onBlur={() => {
                const parsed = Number.parseInt(guestsInput, 10);
                const clampedGuests = Number.isFinite(parsed) ? Math.min(60, Math.max(1, parsed)) : 1;
                setGuestsInput(String(clampedGuests));
              }}
              className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Zonă */}
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#12261E]/80">
            Zonă preferată
          </span>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Alege zona preferată">
            {location.zones.map((availableZone) => {
              const selected = activeZone === availableZone;
              return (
                <button
                  key={availableZone}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setZone(availableZone);
                    setSubmitted(false);
                  }}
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
              onChange={(e) => {
                setFullName(e.target.value);
                setSubmitted(false);
              }}
              placeholder="ex: Andrei Popescu"
              autoComplete="name"
              required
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
              onChange={(e) => {
                setPhone(e.target.value);
                setSubmitted(false);
              }}
              placeholder="07xx xxx xxx"
              autoComplete="tel"
              required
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
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
              }}
              placeholder="nume@exemplu.ro"
              autoComplete="email"
              required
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
            onChange={(e) => {
              setNotes(e.target.value);
              setSubmitted(false);
            }}
            placeholder="ex: scaun copil, alergii, platou pregătit la sosire..."
            className="mt-1.5 w-full rounded-xl border border-[#12261E]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#12261E] focus:border-amber-600 focus:outline-none"
          />
        </div>

        {/* Erori de validare */}
        {!validation.valid && attemptedSubmit && (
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
            Email direct locație:{" "}
            <a href={`mailto:${location.email}`} className="font-medium text-amber-900 underline decoration-amber-500/60 underline-offset-2">
              {location.email}
            </a>
          </p>
          {validation.shouldRedirectToEvents ? (
            <Link
              href="/evenimente"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#12261E] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none"
            >
              Vezi opțiunile pentru evenimente
            </Link>
          ) : (
            <button
              type="submit"
              disabled={holidayInfo?.isClosed === true}
              className="min-h-11 rounded-full bg-[#12261E] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-amber-300 transition hover:bg-[#1B382C] disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none"
            >
              {holidayInfo?.isClosed ? "Restaurantul este închis" : "Pregătește cererea"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
