"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ARTISTIC_PROGRAM } from "@/data/artistic-program";
import type { Weekday } from "@/data/locations";

const WEEKDAYS: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

interface ShowLink {
  locationId: (typeof ARTISTIC_PROGRAM)[number]["locationId"];
  locationName: string;
  activity: string;
  dayLabel: string;
  time: string;
  dateIso: string;
  isToday: boolean;
}

function localDateTime(now: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Bucharest", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return { dateIso: `${values.year}-${values.month}-${values.day}`, hour: Number(values.hour), minute: Number(values.minute) };
}

function getUpcomingShows(now: Date): ShowLink[] {
  const local = localDateTime(now);
  const [year, month, day] = local.dateIso.split("-").map(Number);
  const today = new Date(Date.UTC(year, month - 1, day));
  const currentWeekday = today.getUTCDay();
  const currentTime = `${String(local.hour).padStart(2, "0")}:${String(local.minute).padStart(2, "0")}`;

  return ARTISTIC_PROGRAM.flatMap((schedule) => schedule.performances
    .filter((performance) => performance.activity !== "program de prânz")
    .map((performance) => {
      let daysUntil = (WEEKDAYS.indexOf(performance.weekday) - currentWeekday + 7) % 7;
      if (daysUntil === 0 && performance.time <= currentTime) daysUntil = 7;
      const eventDate = new Date(today.getTime() + daysUntil * 86_400_000);
      const dateIso = eventDate.toISOString().slice(0, 10);
      return { locationId: schedule.locationId, locationName: schedule.name, activity: performance.activity, dayLabel: performance.dayLabel, time: performance.time, dateIso, isToday: daysUntil === 0 };
    })).sort((a, b) => a.dateIso.localeCompare(b.dateIso) || a.time.localeCompare(b.time));
}

export function UpcomingArtisticShows() {
  const [shows, setShows] = useState<ShowLink[]>([]);
  useEffect(() => {
    const update = () => setShows(getUpcomingShows(new Date()));
    update();
    const timerId = window.setInterval(update, 60_000);
    return () => window.clearInterval(timerId);
  }, []);

  if (shows.length === 0) return <div className="mt-5 h-24 animate-pulse rounded-2xl bg-white/5" aria-hidden="true" />;
  return <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{shows.map((show) => <article key={`${show.locationId}-${show.dateIso}-${show.time}`} className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-white/[.04] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-amber-300/30 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none motion-reduce:active:scale-100"><div><p className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">{show.dayLabel} · {show.time}</p><h3 className="mt-1 font-serif text-lg font-semibold">{show.activity}</h3><p className="mt-1 text-xs text-white/60">{show.locationName}</p></div><Link href={`/rezervari?locatie=${show.locationId}&data=${show.dateIso}&ora=${show.time}`} className="inline-flex min-h-9 items-center justify-center rounded-full border border-amber-300/45 px-4 text-[10px] font-bold uppercase tracking-wider text-amber-200 transition hover:bg-amber-400 hover:text-[#12261E] motion-reduce:transition-none">{show.isToday ? "Rezervă pentru această seară" : `Rezervă pentru ${show.dayLabel.toLowerCase()}`}</Link></article>)}</div>;
}
