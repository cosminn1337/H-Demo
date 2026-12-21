"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";
import { EmailComposeOptions } from "@/components/events/EmailComposeOptions";

const RESTAURANTS = [
  { name: "Hanu' Berarilor Oprea Soare", email: "evenimente.hanuberarilor.soare@citygrill.ro" },
  { name: "Hanu' Berarilor Uranus", email: "evenimente.hanuberarilor.uranus@citygrill.ro" },
  { name: "Hanu' Berarilor Casa Elena Lupescu", email: "evenimente.hanuberarilor.lupescu@citygrill.ro" },
];

const EXTRAS = [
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

export function ChristmasInquiryForm() {
  const { locale } = useLocale();
  const isEn = locale === "en";
  const [exclusive, setExclusive] = useState("");
  const [preparedEmail, setPreparedEmail] = useState<{ to: string; subject: string; body: string } | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const restaurant = RESTAURANTS.find((item) => item.name === data.get("restaurant")) ?? RESTAURANTS[0];
    const extras = data.getAll("extra")
      .map((value) => {
        const extra = EXTRAS.find((item) => item.ro === value);
        return isEn ? extra?.en ?? String(value) : String(value);
      })
      .join(", ") || (isEn ? "No extra services selected" : "Niciun serviciu suplimentar selectat");
    const body = isEn
      ? [
          `Name: ${data.get("nume")} ${data.get("prenume")}`,
          `Phone: ${data.get("telefon")}`,
          `Email: ${data.get("email")}`,
          `Restaurant: ${data.get("restaurant")}`,
          `Number of guests: ${data.get("participanti")}`,
          `Date: ${data.get("data")}`,
          `Time: ${data.get("ora")}`,
          `Exclusivity: ${exclusive === "Da" ? "Yes" : "No"}`,
          `Requested services: ${extras}`,
          `Notes: ${data.get("mentiuni")}`,
        ].join("\n")
      : [
          `Nume: ${data.get("nume")} ${data.get("prenume")}`,
          `Telefon: ${data.get("telefon")}`,
          `Email: ${data.get("email")}`,
          `Restaurant: ${data.get("restaurant")}`,
          `Număr participanți: ${data.get("participanti")}`,
          `Data: ${data.get("data")}`,
          `Ora: ${data.get("ora")}`,
          `Exclusivitate: ${exclusive}`,
          `Servicii solicitate: ${extras}`,
          `Mențiuni: ${data.get("mentiuni")}`,
        ].join("\n");
    setPreparedEmail({
      to: restaurant.email,
      subject: isEn ? "Christmas Party 2026 Inquiry" : "Solicitare ofertă Petrecere de Crăciun 2026",
      body,
    });
  }

  const fields = [
    [isEn ? "Last name" : "Nume", "nume", "text"],
    [isEn ? "First name" : "Prenume", "prenume", "text"],
    [isEn ? "Phone" : "Telefon", "telefon", "tel"],
    ["Email", "email", "email"],
  ] as const;

  return (
    <form onSubmit={submit} className="rounded-2xl border border-[#D1B866]/25 bg-[#0A2B1F] p-5 text-[#F3D889] sm:p-8">
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {fields.map(([label, name, type]) => (
          <label key={name} className="text-xs font-semibold">
            {label} *
            <input
              name={name}
              type={type}
              required
              autoComplete={name === "nume" ? "family-name" : name === "prenume" ? "given-name" : name}
              className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white outline-none focus:border-amber-300"
            />
          </label>
        ))}
        <label className="text-xs font-semibold">
          {isEn ? "Restaurant" : "Restaurant"} *
          <select name="restaurant" required className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white">
            <option value="">{isEn ? "Choose restaurant" : "Alege restaurantul"}</option>
            {RESTAURANTS.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold">
          {isEn ? "Number of guests" : "Număr participanți"} *
          <input name="participanti" type="number" min="30" max="500" required defaultValue={30} className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white" />
        </label>
        <label className="text-xs font-semibold">
          {isEn ? "Date" : "Data"} *
          <input name="data" type="date" required className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white" />
        </label>
        <label className="text-xs font-semibold">
          {isEn ? "Time" : "Ora"} *
          <input name="ora" type="time" required className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white" />
        </label>
      </div>
      <fieldset className="mt-5">
        <legend className="text-xs font-semibold">{isEn ? "Exclusivity" : "Exclusivitate"} *</legend>
        <div className="mt-2 flex gap-5 text-sm">
          {[
            { value: "Da", label: isEn ? "Yes" : "Da" },
            { value: "Nu", label: isEn ? "No" : "Nu" },
          ].map((option, index) => (
            <label key={option.value} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="exclusivitate"
                value={option.value}
                checked={exclusive === option.value}
                onChange={() => setExclusive(option.value)}
                required={index === 0}
                className="accent-amber-400"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6 rounded-xl border border-amber-100/15 p-4">
        <legend className="px-2 text-xs font-semibold">{isEn ? "Exclude from offer" : "Oferta să nu conțină"}</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {EXTRAS.map((item) => (
            <label key={item.ro} className="inline-flex items-center gap-2 text-xs">
              <input type="checkbox" name="extra" value={item.ro} className="accent-amber-400" />
              {isEn ? item.en : item.ro}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-5 block text-xs font-semibold">
        {isEn ? "Special notes" : "Mențiuni speciale"}
        <textarea name="mentiuni" rows={4} className="mt-2 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 py-2 text-sm text-white outline-none focus:border-amber-300" />
      </label>
      <label className="mt-5 flex items-start gap-2 rounded-xl border border-amber-100/15 p-3 text-xs">
        <input type="checkbox" required className="mt-0.5 accent-amber-400" />
        <span>
          {isEn ? "I have read and agree to the " : "Am citit și sunt de acord cu "}
          <Link href={localePath(locale, "/termeni")} className="underline underline-offset-2">
            {isEn ? "restaurant terms and conditions" : "termenii și condițiile restaurantului"}
          </Link>
          .
        </span>
      </label>
      <button type="submit" className="mx-auto mt-5 flex min-h-12 items-center justify-center rounded-full bg-[#D9B764] px-10 text-xs font-bold uppercase tracking-[.2em] text-[#12261E] transition hover:bg-amber-300">
        {isEn ? "Send inquiry" : "Trimite solicitarea"}
      </button>
      {preparedEmail && <EmailComposeOptions {...preparedEmail} variant="dark" />}
      <p className="mt-4 text-center text-[11px] text-white/55">
        {isEn
          ? "The inquiry is prepared in your email app and does not represent a confirmed booking."
          : "Solicitarea se pregătește în aplicația de email și nu reprezintă o rezervare confirmată."}
      </p>
    </form>
  );
}
