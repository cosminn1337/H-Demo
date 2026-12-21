"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const RESTAURANTS = [
  { name: "Hanu' Berarilor Oprea Soare", email: "evenimente.hanuberarilor.soare@citygrill.ro" },
  { name: "Hanu' Berarilor Uranus", email: "evenimente.hanuberarilor.uranus@citygrill.ro" },
  { name: "Hanu' Berarilor Casa Elena Lupescu", email: "evenimente.hanuberarilor.lupescu@citygrill.ro" },
];
const EXTRAS = ["Servicii foto / video", "Muzică - DJ", "Aranjamente salon", "Ecran de proiecție", "Live band", "Transport de lux", "Tort personalizat", "Hostess", "Aranjamente florale"];

export function ChristmasInquiryForm() {
  const [exclusive, setExclusive] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const restaurant = RESTAURANTS.find((item) => item.name === data.get("restaurant")) ?? RESTAURANTS[0];
    const extras = data.getAll("extra").join(", ") || "Niciun serviciu suplimentar selectat";
    const body = [
      `Nume: ${data.get("nume")} ${data.get("prenume")}`, `Telefon: ${data.get("telefon")}`, `Email: ${data.get("email")}`,
      `Restaurant: ${data.get("restaurant")}`, `Număr participanți: ${data.get("participanti")}`, `Data: ${data.get("data")}`, `Ora: ${data.get("ora")}`,
      `Exclusivitate: ${exclusive}`, `Servicii solicitate: ${extras}`, `Mențiuni: ${data.get("mentiuni")}`,
    ].join("\n");
    window.location.href = `mailto:${restaurant.email}?subject=${encodeURIComponent("Solicitare ofertă Petrecere de Crăciun 2026")}&body=${encodeURIComponent(body)}`;
  }

  return <form onSubmit={submit} className="rounded-2xl border border-[#D1B866]/25 bg-[#0A2B1F] p-5 text-[#F3D889] sm:p-8">
    <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {[ ["Nume", "nume", "text"], ["Prenume", "prenume", "text"], ["Telefon", "telefon", "tel"], ["Email", "email", "email"] ].map(([label, name, type]) => <label key={name} className="text-xs font-semibold">{label} *<input name={name} type={type} required autoComplete={name === "nume" ? "family-name" : name === "prenume" ? "given-name" : name} className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white outline-none focus:border-amber-300" /></label>)}
      <label className="text-xs font-semibold">Restaurant *<select name="restaurant" required className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white"><option value="">Alege restaurantul</option>{RESTAURANTS.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}</select></label>
      <label className="text-xs font-semibold">Număr participanți *<input name="participanti" type="number" min="30" max="500" required defaultValue={30} className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white" /></label>
      <label className="text-xs font-semibold">Data *<input name="data" type="date" required className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white" /></label>
      <label className="text-xs font-semibold">Ora *<input name="ora" type="time" required className="mt-2 min-h-11 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 text-sm text-white" /></label>
    </div>
    <fieldset className="mt-5"><legend className="text-xs font-semibold">Exclusivitate *</legend><div className="mt-2 flex gap-5 text-sm">{["Da", "Nu"].map((value, index) => <label key={value} className="inline-flex items-center gap-2"><input type="radio" name="exclusivitate" value={value} checked={exclusive === value} onChange={() => setExclusive(value)} required={index === 0} className="accent-amber-400" />{value}</label>)}</div></fieldset>
    <fieldset className="mt-6 rounded-xl border border-amber-100/15 p-4"><legend className="px-2 text-xs font-semibold">Oferta să nu conțină</legend><div className="grid gap-3 sm:grid-cols-3">{EXTRAS.map((item) => <label key={item} className="inline-flex items-center gap-2 text-xs"><input type="checkbox" name="extra" value={item} className="accent-amber-400" />{item}</label>)}</div></fieldset>
    <label className="mt-5 block text-xs font-semibold">Mențiuni speciale<textarea name="mentiuni" rows={4} className="mt-2 w-full rounded-xl border border-amber-100/20 bg-[#061B13] px-3 py-2 text-sm text-white outline-none focus:border-amber-300" /></label>
    <label className="mt-5 flex items-start gap-2 rounded-xl border border-amber-100/15 p-3 text-xs"><input type="checkbox" required className="mt-0.5 accent-amber-400" /><span>Am citit și sunt de acord cu <Link href="/termeni" className="underline underline-offset-2">termenii și condițiile restaurantului</Link>.</span></label>
    <button type="submit" className="mx-auto mt-5 flex min-h-12 items-center justify-center rounded-full bg-[#D9B764] px-10 text-xs font-bold uppercase tracking-[.2em] text-[#12261E] transition hover:bg-amber-300">Trimite solicitarea</button>
    <p className="mt-4 text-center text-[11px] text-white/55">Solicitarea se pregătește în aplicația de email și nu reprezintă o rezervare confirmată.</p>
  </form>;
}
