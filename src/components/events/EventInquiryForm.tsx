"use client";

import { useState, type FormEvent } from "react";
import { LOCATIONS, type LocationId } from "@/data/locations";

export type InquiryEventType = "Nuntă" | "Botez" | "Corporate";

interface EventInquiryFormProps {
  initialType?: InquiryEventType;
}

export function EventInquiryForm({ initialType = "Nuntă" }: EventInquiryFormProps) {
  const [type, setType] = useState<InquiryEventType>(initialType);
  const [locationId, setLocationId] = useState<LocationId>("uranus");
  const [guests, setGuests] = useState(50);
  const location = LOCATIONS.find((item) => item.id === locationId) ?? LOCATIONS[0];

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const lines = [...formData.entries()]
      .filter(([key]) => key !== "eventType" && key !== "locationId")
      .map(([key, value]) => `${key}: ${String(value)}`);
    const subject = `Solicitare ofertă ${type} · ${location.shortName}`;
    window.location.href = `mailto:${location.eventManager?.email ?? location.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent([`Tip eveniment: ${type}`, `Locație: ${location.name}`, ...lines].join("\n"))}`;
  }

  return <form onSubmit={submitInquiry} className="space-y-5 rounded-3xl border border-[#12261E]/10 bg-white p-5 shadow-sm sm:p-8">
    <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-amber-800">Solicitare ofertă</p><h2 className="mt-2 font-serif text-3xl font-semibold text-[#12261E]">Hai să organizăm evenimentul</h2><p className="mt-2 text-sm text-[#12261E]/70">Alege tipul și locația. Formularul se adaptează, iar cererea se pregătește pentru coordonatorul locației.</p></div>
    <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Tip eveniment<select name="eventType" value={type} onChange={(event) => setType(event.target.value as InquiryEventType)} className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm">{["Nuntă", "Botez", "Corporate"].map((item) => <option key={item}>{item}</option>)}</select></label><label className="text-xs font-semibold">Locație<select name="locationId" value={locationId} onChange={(event) => setLocationId(event.target.value as LocationId)} className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm">{LOCATIONS.map((item) => <option key={item.id} value={item.id}>{item.shortName} · max. {item.capacityEvents}</option>)}</select></label></div>
    <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Data dorită<input name="Data dorită" type="date" required className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm" /></label><label className="text-xs font-semibold">Număr invitați ({guests})<input name="Număr invitați" type="range" min="15" max={location.capacityEvents} value={Math.min(guests, location.capacityEvents)} onChange={(event) => setGuests(Number(event.target.value))} className="mt-4 block w-full accent-amber-600" /></label></div>
    {type === "Nuntă" && <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Numele mirilor<input name="Numele mirilor" required placeholder="ex. Ana și Mihai" className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm" /></label><label className="text-xs font-semibold">Stilul evenimentului<select name="Stilul evenimentului" className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm"><option>Tradițional</option><option>Elegant</option><option>Relaxat</option><option>De discutat</option></select></label></div>}
    {type === "Botez" && <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Numele copilului<input name="Numele copilului" required className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm" /></label><label className="text-xs font-semibold">Vârsta copilului<input name="Vârsta copilului" type="text" placeholder="ex. 6 luni" className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm" /></label><label className="text-xs font-semibold sm:col-span-2">Preferințe pentru familii<textarea name="Preferințe pentru familii" rows={2} placeholder="scaune copii, spațiu pentru cărucior..." className="mt-1.5 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 py-2 text-sm" /></label></div>}
    {type === "Corporate" && <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Companie<input name="Companie" required className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm" /></label><label className="text-xs font-semibold">CUI<input name="CUI" className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm" /></label><label className="text-xs font-semibold sm:col-span-2">Format eveniment<select name="Format eveniment" className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm"><option>Cină de echipă</option><option>Lansare / networking</option><option>Conferință / prezentare</option><option>Petrecere de companie</option></select></label></div>}
    <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Numele tău<input name="Nume solicitant" required autoComplete="name" className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm" /></label><label className="text-xs font-semibold">Telefon<input name="Telefon" required type="tel" autoComplete="tel" className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm" /></label><label className="text-xs font-semibold sm:col-span-2">Email<input name="Email" required type="email" autoComplete="email" className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 text-sm" /></label><label className="text-xs font-semibold sm:col-span-2">Detalii suplimentare<textarea name="Detalii suplimentare" rows={3} className="mt-1.5 w-full rounded-xl border border-[#12261E]/15 bg-[#FAF7F2] px-3 py-2 text-sm" /></label></div>
    <button type="submit" className="min-h-12 w-full rounded-full bg-[#12261E] px-6 text-sm font-semibold text-amber-300 transition hover:bg-[#1B382C] motion-reduce:transition-none">Pregătește solicitarea de ofertă</button><p className="text-xs text-[#12261E]/55">Se deschide aplicația de email configurată pe dispozitiv. Coordonatorul confirmă disponibilitatea și oferta.</p>
  </form>;
}
