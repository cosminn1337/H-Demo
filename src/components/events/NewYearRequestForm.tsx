"use client";

import { useState, type FormEvent } from "react";

interface NewYearRequestFormProps {
  location: string;
  email: string;
}

export function NewYearRequestForm({ location, email }: NewYearRequestFormProps) {
  const [guests, setGuests] = useState("2");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [`Locație: ${location}`, `Participanți: ${guests}`, `Nume: ${String(data.get("name") ?? "")}`, `Telefon: ${String(data.get("phone") ?? "")}`, `Email: ${String(data.get("contactEmail") ?? "")}`, `Mențiuni: ${String(data.get("notes") ?? "")}`].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Solicitare Revelion 2027 · ${location}`)}&body=${encodeURIComponent(body)}`;
  }

  return <form onSubmit={submit} className="rounded-2xl bg-[#FAF7F2] p-5"><h3 className="font-serif text-xl font-semibold text-[#12261E]">{location}</h3><div className="mt-4 grid gap-3"><label className="text-xs font-semibold">Număr participanți<input name="guests" type="number" min="1" max="220" value={guests} onChange={(event) => setGuests(event.target.value)} required className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-white px-3 text-sm" /></label><label className="text-xs font-semibold">Nume<input name="name" autoComplete="name" required className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-white px-3 text-sm" /></label><label className="text-xs font-semibold">Telefon<input name="phone" type="tel" autoComplete="tel" required className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-white px-3 text-sm" /></label><label className="text-xs font-semibold">Email<input name="contactEmail" type="email" autoComplete="email" required className="mt-1.5 min-h-11 w-full rounded-xl border border-[#12261E]/15 bg-white px-3 text-sm" /></label><label className="text-xs font-semibold">Mențiuni (opțional)<textarea name="notes" rows={2} className="mt-1.5 w-full rounded-xl border border-[#12261E]/15 bg-white px-3 py-2 text-sm" /></label><button type="submit" className="min-h-11 rounded-full bg-[#12261E] px-5 text-xs font-semibold text-amber-300">Pregătește solicitarea</button></div><p className="mt-3 text-[11px] leading-relaxed text-[#12261E]/60">Se deschide aplicația de email; rezervarea se confirmă după răspunsul echipei.</p></form>;
}
