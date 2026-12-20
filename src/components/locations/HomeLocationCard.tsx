import Link from "next/link";
import type { RestaurantLocation } from "@/data/locations";
import { LOCATION_IMAGES } from "@/data/location-images";
import { Icon } from "@/components/ui/Icon";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { useLocale } from "@/lib/useLocale";

interface HomeLocationCardProps {
  location: RestaurantLocation;
}

export function HomeLocationCard({ location }: HomeLocationCardProps) {
  const { locale } = useLocale();
  const en = locale === "en";
  const city = en && location.city === "București" ? "Bucharest" : location.city;
  const taglines: Record<string, string> = {
    uranus: "A historic gastronomic brewery, known for generous platters and lively evenings.",
    "oprea-soare": "A landmark house in the heart of Bucharest, where history meets the table.",
    "elena-lupescu": "An elegant villa with a garden, made for memorable gatherings.",
    "palatul-mikes": "A historic palace in Cluj, welcoming guests with a distinctive atmosphere.",
  };
  const hours = en
    ? location.hours.display.replaceAll("Duminică", "Sunday").replaceAll("Luni", "Monday").replaceAll("Marți", "Tuesday").replaceAll("Miercuri", "Wednesday").replaceAll("Joi", "Thursday").replaceAll("Vineri", "Friday").replaceAll("Sâmbătă", "Saturday").replaceAll("Dum", "Sun").replaceAll("Mar", "Tue").replaceAll("Mie", "Wed").replaceAll("Joi", "Thu").replaceAll("Vin", "Fri").replaceAll("Sâm", "Sat")
    : location.hours.display;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#12261E]/10 bg-white shadow-[0_8px_32px_rgba(18,38,30,0.06)] transition duration-300 hover:-translate-y-1 hover:border-amber-600/35 hover:shadow-[0_20px_48px_rgba(18,38,30,0.13)] motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative h-48 overflow-hidden bg-[#1B382C]">
        <ImageWithFallback src={LOCATION_IMAGES[location.id]} alt={en ? `Atmosphere at ${location.shortName}` : "Atmosferă de berărie"} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1712]/85 via-transparent to-[#0B1712]/10" />
        <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-[#10231B]/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">{city}</span>
        <div className="absolute inset-x-5 bottom-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300">{en ? `Since 1914 · up to ${location.capacityEvents} guests` : `Din 1914 · până la ${location.capacityEvents} invitați`}</p>
          <h3 className="mt-1 font-serif text-2xl font-semibold leading-tight text-white">{location.shortName}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-6 text-[#12261E]/70">{en ? taglines[location.id] ?? location.tagline : location.tagline}</p>
        <dl className="mt-4 space-y-2.5 border-t border-[#12261E]/10 pt-4 text-xs">
          <div className="flex items-start gap-2.5"><dt className="mt-0.5 text-amber-800"><Icon name="map-pin" /></dt><dd className="leading-5 text-[#12261E]/80">{location.address}</dd></div>
          <div className="flex items-start gap-2.5"><dt className="mt-0.5 text-amber-800"><Icon name="clock" /></dt><dd className="leading-5 text-[#12261E]/80">{hours}</dd></div>
        </dl>
        <div className="mt-auto grid grid-cols-[minmax(0,1fr)_44px_auto] items-center gap-2 pt-5">
          <Link href={`/rezervari?locatie=${location.id}`} aria-label={en ? `Book a table at ${location.shortName}` : `Rezervă o masă la ${location.shortName}`} className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#12261E] px-3 text-[11px] font-bold text-amber-300 transition hover:bg-[#1B382C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"><span>{en ? "Book" : "Rezervă"}</span><Icon name="arrow-up-right" size={14} /></Link>
          <a href={`tel:${location.phone.replace(/\s+/g, "")}`} aria-label={en ? `Call ${location.shortName}` : `Sună la ${location.shortName}`} className="inline-flex min-h-11 w-11 items-center justify-center rounded-full border border-[#12261E]/15 text-xs font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"><Icon name="phone" /></a>
          <Link href="/restaurante" aria-label={en ? `Details about ${location.shortName}` : `Detalii despre ${location.shortName}`} className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-[#12261E]/15 px-3 text-[11px] font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100">{en ? "Details" : "Detalii"}</Link>
        </div>
      </div>
    </article>
  );
}
