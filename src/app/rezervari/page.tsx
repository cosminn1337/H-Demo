import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { LOCATIONS, type LocationId } from "@/data/locations";
import { MENU_ITEMS } from "@/data/menu";
import { ReservationModal } from "@/components/booking/ReservationModal";

export const metadata: Metadata = {
  title: "Rezervări Online | Hanu' Berarilor",
  description:
    "Rezervă o masă în cele 4 locații Hanu' Berarilor (Uranus, Casa Oprea Soare, Casa Elena Lupescu, Palatul Mikes Cluj) cu validare automată a programului.",
};

type ReservationsPageProps = {
  searchParams: Promise<{ locatie?: string | string[]; preparate?: string | string[] }>;
};

export default function ReservationsPage(props: ReservationsPageProps) {
  return (
    <Suspense fallback={<ReservationsLoading />}>
      <ReservationsContent {...props} />
    </Suspense>
  );
}

async function ReservationsContent({ searchParams }: ReservationsPageProps) {
  const params = await searchParams;
  const requestedLocationId = Array.isArray(params.locatie) ? params.locatie[0] : params.locatie;
  const initialLocationId: LocationId = LOCATIONS.find((location) => location.id === requestedLocationId)?.id ?? "uranus";
  await io();
  const dateParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Bucharest",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const localDate = Object.fromEntries(dateParts.map(({ type, value }) => [type, value]));
  const minimumDate = `${localDate.year}-${localDate.month}-${localDate.day}`;
  const requestedSelections = (Array.isArray(params.preparate) ? params.preparate.join(",") : (params.preparate ?? ""))
    .split(",")
    .map((selection) => {
      const [id, optionLabel] = selection.split("::", 2);
      return { id, optionLabel };
    })
    .filter((selection) => selection.id.length > 0);
  const initialNotes = MENU_ITEMS
    .flatMap((item) => {
      const requested = requestedSelections.find((selection) => selection.id === item.id);
      if (!requested || (item.locationIds && !item.locationIds.includes(initialLocationId))) return [];
      const option = item.priceOptions?.find((priceOption) => priceOption.label === requested.optionLabel);
      return [option ? `${item.name} (${option.label})` : item.name];
    })
    .join(", ");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#12261E]/15 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Rezervări rapide · București &amp; Cluj-Napoca
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#12261E] sm:text-5xl">
            Rezervă o masă la han
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#12261E]/75 sm:text-base">
            Formularul verifică automat programul fiecărei case, zilele speciale de
            sărbători și redirecționează grupurile mari (15+ persoane) către oferta de
            evenimente.
          </p>
        </div>

        <Link
          href="/meniu"
          className="rounded-xl border border-[#12261E]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#12261E] hover:bg-[#FAF7F2]"
        >
          Explorează meniul înainte
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <ReservationModal initialLocationId={initialLocationId} minimumDate={minimumDate} initialNotes={initialNotes} />
        </div>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#12261E]/15 bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-[#12261E]">
              Linii directe pe locație
            </h2>
            <p className="mt-1 text-xs text-[#12261E]/70">
              Preferi confirmarea telefonică sau ai o solicitare urgentă?
            </p>

            <ul className="mt-4 space-y-3">
              {LOCATIONS.map((loc) => (
                <li
                  key={loc.id}
                  className="rounded-xl border border-[#12261E]/10 bg-[#FAF7F2] p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#12261E]">
                      {loc.shortName}
                    </span>
                    <span className="text-[#12261E]/65">{loc.city}</span>
                  </div>
                  <p className="mt-1 text-[#12261E]/75">{loc.hours.display}</p>
                  <a
                    href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                    className="mt-1.5 inline-block font-semibold text-amber-800 hover:underline"
                  >
                    {loc.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-500/30 bg-[#12261E] p-6 text-[#FAF7F2]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
              Beneficiu fidelitate
            </p>
            <p className="mt-2 font-serif text-xl font-semibold">
              Cashback prin OUT4FOOD
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#FAF7F2]/80">
              Praguri Silver 8%, Gold 10% și Ambassador 12% la vizitele eligibile în
              restaurantele partenere.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ReservationsLoading() {
  return (
    <div className="mx-auto min-h-[50vh] max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-live="polite">
      <div className="h-10 w-72 animate-pulse rounded-lg bg-[#12261E]/10" />
      <div className="mt-8 h-96 animate-pulse rounded-2xl bg-white" />
    </div>
  );
}
