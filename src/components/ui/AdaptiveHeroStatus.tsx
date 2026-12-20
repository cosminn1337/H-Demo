"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getPerformancesForDate } from "@/data/artistic-program";
import type { LocationId } from "@/data/locations";
import { useLocale } from "@/lib/useLocale";

interface AdaptiveHeroStatusProps {
  breakfastLocationIds: LocationId[];
}

interface HeroStatus {
  type: "breakfast" | "lunch" | "music";
  date: string;
  lines: Array<{ text: string; href: string }>;
}

function bucharestNow(date: Date): { dateIso: string; hour: number; minute: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Bucharest",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return { dateIso: `${values.year}-${values.month}-${values.day}`, hour: Number(values.hour), minute: Number(values.minute) };
}

export function AdaptiveHeroStatus({ breakfastLocationIds }: AdaptiveHeroStatusProps) {
  const { locale } = useLocale();
  const en = locale === "en";
  const [status, setStatus] = useState<HeroStatus | null>(null);

  useEffect(() => {
    const update = () => {
      const current = bucharestNow(new Date());
      const minutes = current.hour * 60 + current.minute;
      if (minutes >= 8 * 60 && minutes <= 11 * 60 && breakfastLocationIds.length > 0) {
        const breakfastNames: Record<LocationId, string> = {
          "oprea-soare": "Casa Oprea Soare",
          "elena-lupescu": "Casa Elena Lupescu",
          uranus: "Uranus",
          "palatul-mikes": "Palatul Mikes Cluj",
        };
        setStatus({ type: "breakfast", date: current.dateIso, lines: breakfastLocationIds.map((id) => ({ text: breakfastNames[id], href: `/rezervari?locatie=${id}` })) });
        return;
      }
      if (minutes >= 11 * 60 + 30 && minutes <= 16 * 60) {
        setStatus({ type: "lunch", date: current.dateIso, lines: [
          { text: en ? "Lunch Special · Bucharest" : "Hai la o Prânzeală · București", href: "/promotii" },
          { text: en ? "Daily Menu · Palatul Mikes, Cluj" : "Meniul Zilei · Palatul Mikes, Cluj", href: "/promotii" },
        ] });
        return;
      }
      if (minutes >= 18 * 60) {
        const tonight = getPerformancesForDate(current.dateIso)
          .filter((performance) => performance.time >= "18:00")
          .slice(0, 2);
        if (tonight.length > 0) {
          setStatus({ type: "music", date: current.dateIso, lines: tonight.map((performance) => ({
            text: `${performance.activity} · ${performance.locationName} · ${performance.time}`,
            href: `/rezervari?locatie=${performance.locationId}&data=${current.dateIso}&ora=${performance.time}`,
          })) });
          return;
        }
      }
      setStatus(null);
    };
    update();
    const timerId = window.setInterval(update, 60_000);
    return () => window.clearInterval(timerId);
  }, [breakfastLocationIds, en]);

  if (!status || status.lines.length === 0) return null;
  const label = status.type === "breakfast" ? (en ? "Morning at the Han" : "Dimineață la Han") : status.type === "lunch" ? (en ? "Lunch break" : "Pauza de prânz") : (en ? "Live tonight" : "Diseară live");

  return <div className="mt-5 inline-flex max-w-full flex-col gap-2 rounded-2xl border border-white/15 bg-[#10251D]/80 px-4 py-3 text-left shadow-lg shadow-black/10 backdrop-blur-sm" aria-live="polite">
    <span className="text-[10px] font-bold uppercase tracking-[.18em] text-amber-300">{label}</span>
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
      {status.lines.map((line) => <Link key={line.text} href={line.href} className="inline-flex min-h-8 items-center gap-2 text-xs font-medium text-white/90 transition hover:text-amber-200 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"><span>{line.text}</span>{status.type === "music" && <span className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-bold text-[#12261E]">{en ? "Book for tonight →" : "Rezervă pentru această seară →"}</span>}</Link>)}
    </div>
  </div>;
}
