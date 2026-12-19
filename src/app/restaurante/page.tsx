import type { Metadata } from "next";
import Link from "next/link";
import { LocationDirectory } from "@/components/locations/LocationDirectory";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export const metadata: Metadata = {
  title: "Restaurante | Descoperă cele patru case Hanu' Berarilor",
  description:
    "Alege dintre cele patru restaurante Hanu' Berarilor din București și Cluj-Napoca. Vezi programul, adresa, zonele și rezervă direct.",
};

const ARTISTIC_PROGRAM = [
  {
    name: "Casa Oprea Soare",
    note: "Pian, vioară și dansuri populare",
    rows: ["Marți · 19:30 — pian și vioară", "Miercuri · 20:30 — dansuri populare", "Joi · 19:30 — pian și vioară", "Sâmbătă · 20:30 — dansuri populare"],
  },
  {
    name: "Casa Elena Lupescu",
    note: "Muzică live în seri alese",
    rows: ["Miercuri · 19:30 — Gheorghe Eduard", "Joi · 19:30 — pian", "Vineri · 19:30 — Arya Band", "Duminică · 14:30 — pian"],
  },
  {
    name: "Uranus",
    note: "Taraful Andrei Racu Band",
    rows: ["Joi · 19:30", "Vineri · 19:30", "Sâmbătă · 19:30", "Duminică · 14:30 — program de prânz"],
  },
];

export default function LocationsPage() {
  return (
    <div className="pb-20">
      <section className="relative isolate overflow-hidden bg-[#12261E] text-[#FAF7F2]">
        <div className="absolute inset-0 -z-20"><ImageWithFallback src="https://hanuberarilor.ro/wp-content/uploads/2024/01/slider-homebar2.png" alt="Fațada istorică Hanu' Berarilor" priority sizes="100vw" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1712]/95 via-[#0B1712]/80 to-[#0B1712]/45" />
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300">București · Cluj-Napoca · Din 1914</p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl font-medium leading-tight sm:text-6xl">Patru case cu istorie.<br /><em className="font-normal text-amber-300">Un loc pentru fiecare poveste.</em></h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">Descoperă atmosfera fiecărei berării, compară programul și alege masa la care vrei să te așezi.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#locatii" className="rounded-full bg-amber-500 px-6 py-3.5 text-sm font-bold text-[#12261E] transition hover:-translate-y-0.5 hover:bg-amber-400">Alege o locație ↓</a>
            <Link href="/evenimente" className="rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-amber-300 hover:text-amber-200">Planifică un eveniment</Link>
          </div>
        </div>
      </section>

      <section id="locatii" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-800">Găsește-ți locul</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">Care casă ți se potrivește?</h2>
          <p className="mt-3 text-sm leading-6 text-[#12261E]/70">Filtrează după oraș și compară dintr-o privire atmosfera, programul și opțiunile de rezervare.</p>
        </div>
        <LocationDirectory />
      </section>

      <section id="program-artistic" className="scroll-mt-24 bg-[#12261E] px-4 py-14 text-[#FAF7F2] sm:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">Muzică live · Momente de spectacol</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">Seri care au ritmul lor</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">Alege seara, găsește-ți masa și bucură-te de atmosfera Hanului.</p>
            </div>
            <p className="text-xs text-white/65">Programul poate varia. Confirmă telefonic cu locația.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {ARTISTIC_PROGRAM.map((schedule) => (
              <article key={schedule.name} className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 sm:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300">{schedule.note}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold">{schedule.name}</h3>
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-white/75">
                  {schedule.rows.map((row) => <li key={row}>{row}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-400/20 bg-white/[0.04] p-5">
            <p className="text-sm text-white/80">Ai găsit seara potrivită? Rezervă din timp.</p>
            <Link href="/rezervari" className="rounded-full bg-amber-500 px-5 py-3 text-xs font-bold text-[#12261E] hover:bg-amber-400">Rezervă o masă</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
