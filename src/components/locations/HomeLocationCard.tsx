import type { RestaurantLocation } from "@/data/locations";
import type { Locale } from "@/lib/locale-context";
import { LOCATION_IMAGES } from "@/data/location-images";
import { HOME_LOCATION_TAGLINE_EN, translateCityToEnglish, translateHoursToEnglish } from "@/data/home-translations";
import { translateAddressToEnglish } from "@/data/location-translations";
import { Icon } from "@/components/ui/Icon";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { HomeLocationActions } from "@/components/locations/HomeLocationActions";

interface HomeLocationCardProps {
  location: RestaurantLocation;
  locale: Locale;
}

/** Server Component: randează direct textul în limba rutei; doar acțiunile sunt client. */
export function HomeLocationCard({ location, locale }: HomeLocationCardProps) {
  const isEn = locale === "en";
  const cityLabel = isEn ? translateCityToEnglish(location.city) : location.city;
  const capacityLabel = isEn
    ? `Since 1914 · up to ${location.capacityEvents} guests`
    : `Din 1914 · până la ${location.capacityEvents} invitați`;
  const tagline = isEn ? (HOME_LOCATION_TAGLINE_EN[location.id] ?? location.tagline) : location.tagline;
  const hours = isEn ? translateHoursToEnglish(location.hours.display) : location.hours.display;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#12261E]/10 bg-white shadow-[0_8px_32px_rgba(18,38,30,0.06)] transition duration-300 hover:-translate-y-1 hover:border-amber-600/35 hover:shadow-[0_20px_48px_rgba(18,38,30,0.13)] motion-reduce:transform-none motion-reduce:transition-none">
      <div className="relative h-48 overflow-hidden bg-[#1B382C]">
        <ImageWithFallback src={LOCATION_IMAGES[location.id]} alt="Atmosferă de berărie" altEn={`Atmosphere at ${location.shortName}`} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1712]/85 via-transparent to-[#0B1712]/10" />
        <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-[#10231B]/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">{cityLabel}</span>
        <div className="absolute inset-x-5 bottom-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300">{capacityLabel}</p>
          <h3 className="mt-1 font-serif text-2xl font-semibold leading-tight text-white">{location.shortName}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-6 text-[#12261E]/70">{tagline}</p>
        <dl className="mt-4 space-y-2.5 border-t border-[#12261E]/10 pt-4 text-xs">
          <div className="flex items-start gap-2.5"><dt className="mt-0.5 text-amber-800"><Icon name="map-pin" /></dt><dd className="leading-5 text-[#12261E]/80">{isEn ? translateAddressToEnglish(location.address) : location.address}</dd></div>
          <div className="flex items-start gap-2.5"><dt className="mt-0.5 text-amber-800"><Icon name="clock" /></dt><dd className="leading-5 text-[#12261E]/80">{hours}</dd></div>
        </dl>
        <HomeLocationActions locationId={location.id} shortName={location.shortName} phoneDigits={location.phone.replace(/\s+/g, "")} address={`${location.name}, ${location.address}, ${location.city}`} />
      </div>
    </article>
  );
}
