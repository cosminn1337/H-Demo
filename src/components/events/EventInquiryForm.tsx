"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { LOCATIONS, type LocationId } from "@/data/locations";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";
import { EmailComposeOptions } from "@/components/events/EmailComposeOptions";

export type InquiryEventType = "Corporate" | "Nuntă" | "Botez" | "Majorat" | "Zi de naștere" | "Cununie" | "Aniversare" | "Alt tip";

interface EventInquiryFormProps {
  initialType?: InquiryEventType;
  selectedType?: InquiryEventType;
  onTypeChange?: (type: InquiryEventType) => void;
}

const EVENT_TYPES: { value: InquiryEventType; en: string }[] = [
  { value: "Corporate", en: "Corporate" },
  { value: "Nuntă", en: "Wedding" },
  { value: "Botez", en: "Christening" },
  { value: "Majorat", en: "18th Birthday" },
  { value: "Zi de naștere", en: "Birthday" },
  { value: "Cununie", en: "Civil ceremony" },
  { value: "Aniversare", en: "Anniversary" },
  { value: "Alt tip", en: "Other" },
];

const EXCLUSIONS = [
  { ro: "Servicii foto / video", en: "Photo / video services" },
  { ro: "Muzică - DJ", en: "Music - DJ" },
  { ro: "Aranjamente salon", en: "Hall decorations" },
  { ro: "Ecran de proiecție", en: "Projection screen" },
  { ro: "Live band", en: "Live band" },
  { ro: "Transport de lux", en: "Luxury transport" },
  { ro: "Tort personalizat", en: "Custom cake" },
  { ro: "Hostess", en: "Hostess" },
  { ro: "Aranjamente florale", en: "Floral arrangements" },
];

const TIME_OPTIONS = ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
const FIELD_LABELS_EN: Record<string, string> = {
  Nume: "Last name",
  Prenume: "First name",
  Telefon: "Phone",
  "Număr participanți": "Number of guests",
  Data: "Date",
  Ora: "Time",
  Exclusivitate: "Exclusivity",
  "Oferta să nu conțină": "Exclude from offer",
  "Mențiuni speciale": "Special notes",
};

export function EventInquiryForm({ initialType = "Nuntă", selectedType, onTypeChange }: EventInquiryFormProps) {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const [localType, setLocalType] = useState<InquiryEventType>(initialType);
  const type = selectedType ?? localType;
  const [locationId, setLocationId] = useState<LocationId>("uranus");
  const [preparedEmail, setPreparedEmail] = useState<{ to: string; subject: string; body: string } | null>(null);
  const location = LOCATIONS.find((item) => item.id === locationId) ?? LOCATIONS[0];

  function changeType(value: InquiryEventType) {
    setLocalType(value);
    onTypeChange?.(value);
  }

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const typeLabel = EVENT_TYPES.find((item) => item.value === type)?.en ?? type;
    const lines = [...formData.entries()]
      .filter(([key]) => key !== "eventType" && key !== "locationId")
      .map(([key, value]) => {
        const rawValue = String(value);
        const label = isEn ? FIELD_LABELS_EN[key] ?? key : key;
        const translatedValue = isEn && key === "Exclusivitate"
          ? rawValue === "Da" ? "Yes" : "No"
          : isEn && key === "Oferta să nu conțină"
            ? EXCLUSIONS.find((item) => item.ro === rawValue)?.en ?? rawValue
            : rawValue;
        return `${label}: ${translatedValue}`;
      });
    const subject = `${isEn ? "Event inquiry" : "Solicitare ofertă"} ${isEn ? typeLabel : type} · ${location.shortName}`;
    setPreparedEmail({
      to: location.eventManager?.email ?? location.email,
      subject,
      body: isEn
        ? [`Event type: ${typeLabel}`, `Location: ${location.name}`, ...lines].join("\n")
        : [`Tip eveniment: ${type}`, `Locație: ${location.name}`, ...lines].join("\n"),
    });
  }

  const inputClass = "mt-1.5 min-h-10 w-full rounded-sm border border-[#12261E]/25 bg-white px-2.5 text-sm text-[#12261E] outline-none focus:border-[#116B3A] focus:ring-1 focus:ring-[#116B3A]";
  const labelClass = "block text-xs font-semibold text-[#12261E]";

  return (
    <form onSubmit={submitInquiry} className="space-y-5 border border-[#12261E]/15 bg-white p-5 text-[#12261E] sm:p-8">
      <div className="max-w-3xl space-y-2 text-xs leading-relaxed text-[#12261E]/80">
        <p>{isEn ? "Choose the right restaurant for your event in Bucharest." : "Alege restaurantul potrivit pentru evenimentul tău, în București."}</p>
        <p>
          {isEn
            ? "After completing this form, an events coordinator will contact you and help with every decision, from choosing the best City Grill venue to the theme, menu and live entertainment."
            : "După completarea acestui formular, un consilier de evenimente te va contacta și te va sprijini în luarea tuturor deciziilor, de la alegerea celui mai potrivit restaurant din rețeaua Grupului City Grill, până la alegerea tematicii, a meniului și a unui program artistic personalizat."}
        </p>
        <p>
          {isEn
            ? "Fill in the form now to receive a tailored offer matching your exact requirements!"
            : "Completează acum formularul, pentru a primi o ofertă personalizată care să răspundă exact cerințelor tale!"}
        </p>
      </div>

      <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
        <label className={labelClass}>{isEn ? "Last name" : "Nume"} *<input name="Nume" required autoComplete="family-name" className={inputClass} /></label>
        <label className={labelClass}>{isEn ? "First name" : "Prenume"} *<input name="Prenume" required autoComplete="given-name" className={inputClass} /></label>
        <label className={labelClass}>{isEn ? "Phone" : "Telefon"} *<input name="Telefon" required type="tel" autoComplete="tel" className={inputClass} /></label>
        <label className={labelClass}>Email *<input name="Email" required type="email" autoComplete="email" className={inputClass} /></label>
        <label className={`${labelClass} sm:col-span-2`}>
          {isEn ? "Event type" : "Tipul evenimentului"} *
          <select name="eventType" value={type} onChange={(event) => changeType(event.target.value as InquiryEventType)} className={inputClass}>
            {EVENT_TYPES.map((item) => (
              <option key={item.value} value={item.value}>
                {isEn ? item.en : item.value}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          {isEn ? "Restaurant" : "Restaurant"} *
          <select name="locationId" value={locationId} onChange={(event) => setLocationId(event.target.value as LocationId)} className={inputClass}>
            {LOCATIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.shortName}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>{isEn ? "Number of guests" : "Număr participanți"} *<input name="Număr participanți" type="number" min="15" max={location.capacityEvents} required className={inputClass} /></label>
        <label className={labelClass}>{isEn ? "Date" : "Data"} *<input name="Data" type="date" required className={inputClass} /></label>
        <label className={labelClass}>
          {isEn ? "Time" : "Ora"} *
          <select name="Ora" required defaultValue="" className={inputClass}>
            <option value="" disabled>{isEn ? "Choose time" : "Alege ora"}</option>
            {TIME_OPTIONS.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </label>
      </div>

      <fieldset>
        <legend className={`${labelClass} mb-2`}>{isEn ? "Exclusivity" : "Exclusivitate"} *</legend>
        <div className="flex gap-5 text-xs">
          <label className="inline-flex items-center gap-2"><input type="radio" name="Exclusivitate" value="Da" required className="accent-[#116B3A]" />{isEn ? "Yes" : "Da"}</label>
          <label className="inline-flex items-center gap-2"><input type="radio" name="Exclusivitate" value="Nu" className="accent-[#116B3A]" />{isEn ? "No" : "Nu"}</label>
        </div>
      </fieldset>

      <fieldset className="border border-[#12261E]/15 p-3">
        <legend className="px-1 text-xs font-semibold">{isEn ? "Exclude from offer" : "Oferta să nu conțină"}</legend>
        <div className="grid gap-x-4 gap-y-2 sm:grid-cols-3">
          {EXCLUSIONS.map((item) => (
            <label key={item.ro} className="inline-flex items-center gap-2 text-xs">
              <input type="checkbox" name="Oferta să nu conțină" value={item.ro} className="accent-[#116B3A]" />
              {isEn ? item.en : item.ro}
            </label>
          ))}
        </div>
      </fieldset>

      <label className={labelClass}>{isEn ? "Special notes" : "Mențiuni speciale"}<textarea name="Mențiuni speciale" rows={4} className="mt-1.5 w-full resize-y rounded-sm border border-[#12261E]/25 bg-white px-2.5 py-2 text-sm outline-none focus:border-[#116B3A]" /></label>
      <label className="block text-xs font-semibold">
        <span>{isEn ? "Terms and Conditions" : "Termeni și Condiții"} *</span>
        <span className="mt-1.5 flex items-start gap-2 border border-[#12261E]/15 p-2.5 font-normal">
          <input type="checkbox" required className="mt-0.5 accent-[#116B3A]" />
          <span>
            {isEn ? "I have read and agree to the " : "Am citit și sunt de acord cu "}
            <Link href={localePath(locale, "/termeni")} className="text-[#116B3A] underline">
              {isEn ? "restaurant terms and conditions" : "termenii și condițiile restaurantului"}
            </Link>
          </span>
        </span>
      </label>
      <button type="submit" className="min-h-9 rounded-sm bg-[#08783B] px-4 text-xs font-semibold text-white transition hover:bg-[#065F30] motion-reduce:transition-none">
        {isEn ? "Submit" : "Trimite"}
      </button>
      {preparedEmail && <EmailComposeOptions {...preparedEmail} variant="light" />}
      <p className="text-[11px] text-[#12261E]/55">
        {isEn
          ? "The inquiry is prepared in your email app; event confirmation is handled by the coordinator."
          : "Solicitarea se pregătește în aplicația de email; confirmarea evenimentului se face de către coordonator."}
      </p>
    </form>
  );
}
