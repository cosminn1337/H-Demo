import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { LOCATIONS, type LocationId } from "@/data/locations";
import { MENU_ITEMS } from "@/data/menu";
import { ReservationModal } from "@/components/booking/ReservationModal";
import { PageHero } from "@/components/ui/PageHero";
import { buildPageMetadata } from "@/lib/seo";
import { getMenuItemDisplay } from "@/data/menu-translations";
import { translateCityToEnglish, translateHoursToEnglish } from "@/data/home-translations";
import { localePath } from "@/lib/locale-path";
import type { Locale } from "@/lib/locale-context";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(
    locale,
    "/rezervari",
    {
      title: "Rezervări Online | Hanu' Berarilor",
      description: "Rezervă o masă în cele 4 locații Hanu' Berarilor (Uranus, Casa Oprea Soare, Casa Elena Lupescu, Palatul Mikes Cluj) cu validare automată a programului.",
    },
    {
      title: "Online Reservations | Hanu' Berarilor",
      description: "Book a table at any of the 4 Hanu' Berarilor locations (Uranus, Casa Oprea Soare, Casa Elena Lupescu, Palatul Mikes Cluj) with instant opening-hours validation.",
    }
  );
}

type ReservationsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ locatie?: string | string[]; preparate?: string | string[]; data?: string | string[]; ora?: string | string[]; persoane?: string | string[] }>;
};

export default function ReservationsPage(props: ReservationsPageProps) {
  return (
    <Suspense fallback={<ReservationsLoading />}>
      <ReservationsContent {...props} />
    </Suspense>
  );
}

async function ReservationsContent({ params, searchParams }: ReservationsPageProps) {
  const { locale: localeParam } = await params;
  const locale: Locale = localeParam === "en" ? "en" : "ro";
  const isEn = locale === "en";
  const query = await searchParams;
  const requestedLocationId = Array.isArray(query.locatie) ? query.locatie[0] : query.locatie;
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
  const requestedDate = Array.isArray(query.data) ? query.data[0] : query.data;
  const initialDate = requestedDate && /^\d{4}-\d{2}-\d{2}$/.test(requestedDate) && requestedDate >= minimumDate ? requestedDate : minimumDate;
  const requestedTime = Array.isArray(query.ora) ? query.ora[0] : query.ora;
  const initialTime = requestedTime && /^\d{2}:\d{2}$/.test(requestedTime) ? requestedTime : undefined;
  const requestedGuests = Number.parseInt(Array.isArray(query.persoane) ? query.persoane[0] ?? "" : query.persoane ?? "", 10);
  const initialGuests = Number.isFinite(requestedGuests) ? Math.min(60, Math.max(1, requestedGuests)) : 4;
  const requestedSelections = (Array.isArray(query.preparate) ? query.preparate.join(",") : (query.preparate ?? ""))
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
      const name = getMenuItemDisplay(item, locale).name;
      return [option ? `${name} (${option.label})` : name];
    })
    .join(", ");

  return (
    <>
      <PageHero
        eyebrow={isEn ? "Reservations · Bucharest & Cluj-Napoca" : "Rezervări · București & Cluj-Napoca"}
        title={isEn ? "Book a table at the Han" : "Rezervă o masă la han"}
        description={isEn ? "Choose your location, date and preferred time. Requests for groups of 15 or more are handled through our events team." : "Alege locația, data și ora preferată. Solicitările pentru grupuri de 15 sau mai multe persoane continuă prin fluxul de evenimente."}
        actions={<Link href={localePath(locale, "/meniu")} className="inline-flex min-h-11 items-center rounded-full border border-white/35 px-5 text-xs font-semibold text-white transition hover:border-amber-300 hover:text-amber-200 motion-reduce:transition-none">{isEn ? "Explore the menu" : "Explorează meniul"}</Link>}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <ReservationModal initialLocationId={initialLocationId} initialDate={initialDate} initialTime={initialTime} initialGuests={initialGuests} minimumDate={minimumDate} initialNotes={initialNotes} />
        </div>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#12261E]/15 bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-[#12261E]">
              {isEn ? "Call a location directly" : "Linii directe pe locație"}
            </h2>
            <p className="mt-1 text-xs text-[#12261E]/70">
              {isEn ? "Prefer to confirm by phone or have an urgent request?" : "Preferi confirmarea telefonică sau ai o solicitare urgentă?"}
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
                    <span className="text-[#12261E]/65">{isEn ? translateCityToEnglish(loc.city) : loc.city}</span>
                  </div>
                  <p className="mt-1 text-[#12261E]/75">{isEn ? translateHoursToEnglish(loc.hours.display) : loc.hours.display}</p>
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
              {isEn ? "Loyalty benefit" : "Beneficiu fidelitate"}
            </p>
            <p className="mt-2 font-serif text-xl font-semibold">
              Cashback prin OUT4FOOD
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#FAF7F2]/80">
              {isEn
                ? "Silver 8%, Gold 10% and Ambassador 12% cashback on eligible visits at participating restaurants."
                : "Praguri Silver 8%, Gold 10% și Ambassador 12% la vizitele eligibile în restaurantele partenere."}
            </p>
          </div>
        </aside>
      </div>
      </div>
    </>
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
