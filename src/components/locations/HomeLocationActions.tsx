"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";

interface HomeLocationActionsProps {
  locationId: string;
  shortName: string;
  /** Număr de telefon fără spații, pentru href-ul tel: */
  phoneDigits: string;
  address: string;
}

/** Singura parte interactivă/localizată a cardului: etichete și aria-label-uri în funcție de limbă. */
export function HomeLocationActions({ locationId, shortName, phoneDigits, address }: HomeLocationActionsProps) {
  const { locale } = useLocale();
  const en = locale === "en";
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  return (
    <div className="mt-auto grid grid-cols-[minmax(0,1fr)_40px_40px_auto] items-center gap-2 pt-5">
      <Link href={localePath(locale, `/rezervari?locatie=${locationId}`)} aria-label={en ? `Book a table at ${shortName}` : `Rezervă o masă la ${shortName}`} className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#12261E] px-3 text-[11px] font-bold text-amber-300 transition hover:bg-[#1B382C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"><span>{en ? "Book" : "Rezervă"}</span><Icon name="arrow-up-right" size={14} /></Link>
      <a href={`tel:${phoneDigits}`} aria-label={en ? `Call ${shortName}` : `Sună la ${shortName}`} className="inline-flex min-h-11 w-10 items-center justify-center rounded-full border border-[#12261E]/15 text-xs font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"><Icon name="phone" /></a>
      <a href={mapsHref} target="_blank" rel="noopener noreferrer" aria-label={en ? `Directions to ${shortName}` : `Direcții către ${shortName}`} title={en ? "Open in Google Maps" : "Deschide în Google Maps"} className="inline-flex min-h-11 w-10 items-center justify-center rounded-full border border-[#12261E]/15 text-xs font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"><Icon name="map-pin" /></a>
      <Link href={localePath(locale, "/restaurante")} aria-label={en ? `Details about ${shortName}` : `Detalii despre ${shortName}`} className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-[#12261E]/15 px-3 text-[11px] font-semibold text-[#12261E] transition hover:border-amber-700 hover:bg-amber-50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100">{en ? "Details" : "Detalii"}</Link>
    </div>
  );
}
