import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { LocationDirectory } from "@/components/locations/LocationDirectory";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { UpcomingArtisticShows } from "@/components/events/UpcomingArtisticShows";
import { buildPageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/locale-context";
import { localePath } from "@/lib/locale-path";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(
    locale,
    "/restaurante",
    {
      title: "Restaurante | Descoperă cele patru case Hanu' Berarilor",
      description: "Alege dintre cele patru restaurante Hanu' Berarilor din București și Cluj-Napoca. Vezi programul, adresa, zonele și rezervă direct.",
    },
    {
      title: "Restaurants | Discover the Four Hanu' Berarilor Houses",
      description: "Choose from the four Hanu' Berarilor restaurants in Bucharest and Cluj-Napoca. Check opening hours, addresses, areas and book directly.",
    }
  );
}

async function RestaurantsContent({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "ro";
  const isEn = locale === "en";

  return (
    <div className="pb-20">
      <section className="relative isolate overflow-hidden bg-[#12261E] text-[#FAF7F2]">
        <div className="absolute inset-0 -z-20"><ImageWithFallback src="https://hanuberarilor.ro/wp-content/uploads/2024/01/slider-homebar2.png" alt="Fațada istorică Hanu' Berarilor" altEn="Historic Hanu' Berarilor facade" priority sizes="100vw" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1712]/95 via-[#0B1712]/80 to-[#0B1712]/45" />
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300">
            {isEn ? "Bucharest · Cluj-Napoca · Since 1914" : "București · Cluj-Napoca · Din 1914"}
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl font-medium leading-tight sm:text-6xl">
            {isEn ? (
              <>Four historic houses.<br /><em className="font-normal text-amber-300">A place for every story.</em></>
            ) : (
              <>Patru case cu istorie.<br /><em className="font-normal text-amber-300">Un loc pentru fiecare poveste.</em></>
            )}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            {isEn
              ? "Discover the atmosphere of each brewery, compare opening hours and choose the table you want to sit at."
              : "Descoperă atmosfera fiecărei berării, compară programul și alege masa la care vrei să te așezi."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#locatii" className="rounded-full bg-amber-500 px-6 py-3.5 text-sm font-bold text-[#12261E] transition hover:-translate-y-0.5 hover:bg-amber-400">
              {isEn ? "Choose a location ↓" : "Alege o locație ↓"}
            </a>
            <Link href={localePath(locale, "/evenimente")} className="rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-amber-300 hover:text-amber-200">
              {isEn ? "Plan an event" : "Planifică un eveniment"}
            </Link>
          </div>
        </div>
      </section>

      <section id="locatii" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-800">
            {isEn ? "Find your place" : "Găsește-ți locul"}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
            {isEn ? "Which house suits you?" : "Care casă ți se potrivește?"}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#12261E]/70">
            {isEn
              ? "Filter by city and compare atmosphere, opening hours and booking options at a glance."
              : "Filtrează după oraș și compară dintr-o privire atmosfera, programul și opțiunile de rezervare."}
          </p>
        </div>
        <LocationDirectory />
      </section>

      <section id="program-artistic" className="scroll-mt-24 bg-[#12261E] px-4 py-14 text-[#FAF7F2] sm:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                {isEn ? "Live music · Entertainment" : "Muzică live · Momente de spectacol"}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                {isEn ? "Evenings with their own rhythm" : "Seri care au ritmul lor"}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
                {isEn
                  ? "Choose your evening, find your table and enjoy the Han atmosphere."
                  : "Alege seara, găsește-ți masa și bucură-te de atmosfera Hanului."}
              </p>
            </div>
            <p className="text-xs text-white/65">
              {isEn ? "Schedule may vary. Please confirm by phone with the venue." : "Programul poate varia. Confirmă telefonic cu locația."}
            </p>
          </div>
          <UpcomingArtisticShows />
        </div>
      </section>
    </div>
  );
}

export default function RestaurantsPage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={null}>
      <RestaurantsContent params={params} />
    </Suspense>
  );
}
