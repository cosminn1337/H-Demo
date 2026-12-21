"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ARTISTIC_PROGRAM } from "@/data/artistic-program";
import type { LocationId, Weekday } from "@/data/locations";
import { useLocale } from "@/lib/useLocale";
import { localePath } from "@/lib/locale-path";

const WEEKDAYS: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
type ProgramTab = "upcoming" | LocationId;

interface ShowLink {
  locationId: LocationId;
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

function reservationLabel(show: ShowLink, en: boolean) {
  if (show.time < "16:00") return en ? (show.isToday ? "Book for lunch" : `Book for ${showDay(show, true)} lunch`) : (show.isToday ? "Rezervă pentru prânz" : `Rezervă pentru ${show.dayLabel.toLowerCase()} la prânz`);
  return en ? (show.isToday ? "Book for tonight" : `Book for ${showDay(show, true)}`) : (show.isToday ? "Rezervă pentru această seară" : `Rezervă pentru ${show.dayLabel.toLowerCase()}`);
}

function showDay(show: ShowLink, en: boolean) {
  if (!en) return show.dayLabel;
  const days: Record<string, string> = { "Duminică": "Sunday", "Luni": "Monday", "Marți": "Tuesday", "Miercuri": "Wednesday", "Joi": "Thursday", "Vineri": "Friday", "Sâmbătă": "Saturday" };
  return days[show.dayLabel] ?? show.dayLabel;
}

function showActivity(activity: string, en: boolean) {
  if (!en) return activity;
  const activities: Record<string, string> = { "Pian și Vioară": "Piano & Violin", "Dansuri Populare": "Folk Dancing", "Program de Prânz": "Lunch Programme", "Pian": "Piano" };
  return activities[activity] ?? activity;
}

function formattedDate(show: ShowLink, en: boolean) {
  const date = new Date(`${show.dateIso}T12:00:00Z`);
  return new Intl.DateTimeFormat(en ? "en-GB" : "ro-RO", { timeZone: "Europe/Bucharest", day: "numeric", month: "long" }).format(date);
}

export function UpcomingArtisticShows() {
  const { locale } = useLocale();
  const en = locale === "en";
  const [shows, setShows] = useState<ShowLink[]>([]);
  const [activeTab, setActiveTab] = useState<ProgramTab>("upcoming");

  useEffect(() => {
    const update = () => setShows(getUpcomingShows(new Date()));
    update();
    const timerId = window.setInterval(update, 60_000);
    return () => window.clearInterval(timerId);
  }, []);

  const filteredShows = useMemo(() => activeTab === "upcoming" ? shows : shows.filter((show) => show.locationId === activeTab), [activeTab, shows]);
  const featuredShow = filteredShows[0];
  const otherShows = filteredShows.slice(1, 4);
  const tabs: Array<{ id: ProgramTab; label: string }> = [
    { id: "upcoming", label: en ? "Upcoming" : "Următoarele" },
    ...ARTISTIC_PROGRAM.map((schedule) => ({ id: schedule.locationId, label: schedule.name })),
  ];

  if (shows.length === 0) return <div className="mt-5 h-44 animate-pulse rounded-2xl bg-white/5" aria-hidden="true" />;

  return <div className="mt-6">
    {featuredShow ? <article className="relative overflow-hidden rounded-2xl border border-amber-300/45 bg-[linear-gradient(120deg,rgba(217,183,100,.13),rgba(255,255,255,.035)_58%)] p-5 sm:p-6">
      <div className="absolute right-0 top-0 h-32 w-32 translate-x-1/3 -translate-y-1/3 rounded-full border border-amber-300/10" aria-hidden="true" />
      <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div><p className="text-[10px] font-bold uppercase tracking-[.19em] text-amber-300">{en ? "Next live performance" : "Următorul spectacol"}</p><p className="mt-2 text-xs text-white/65">{showDay(featuredShow, en)} · {formattedDate(featuredShow, en)} · {featuredShow.time}</p><h3 className="mt-1 font-serif text-2xl font-semibold text-white sm:text-3xl">{showActivity(featuredShow.activity, en)}</h3><p className="mt-1 text-sm text-white/70">{featuredShow.locationName}</p></div>
        <Link href={localePath(locale, `/rezervari?locatie=${featuredShow.locationId}&data=${featuredShow.dateIso}&ora=${featuredShow.time}`)} className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-amber-400 px-5 text-xs font-bold text-[#12261E] transition hover:-translate-y-0.5 hover:bg-amber-300 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none motion-reduce:active:scale-100">{reservationLabel(featuredShow, en)} →</Link>
      </div>
    </article> : <p className="rounded-xl bg-white/5 p-4 text-sm text-white/70">{en ? "No upcoming performances are scheduled for this restaurant." : "Nu sunt spectacole programate pentru această locație în perioada următoare."}</p>}

    <div className="mt-5 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label={en ? "Filter live music schedule" : "Filtrează programul artistic"}>{tabs.map((tab) => <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} onClick={() => setActiveTab(tab.id)} className={`min-h-9 shrink-0 rounded-full border px-4 text-[10px] font-semibold transition-colors active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 ${activeTab === tab.id ? "border-amber-300 bg-amber-300 text-[#12261E]" : "border-white/15 text-white/70 hover:border-amber-300/50 hover:text-white"}`}>{tab.label}</button>)}</div>

    {otherShows.length > 0 ? <div className="divide-y divide-white/10">{otherShows.map((show) => <article key={`${show.locationId}-${show.dateIso}-${show.time}`} className="grid gap-2 py-3 transition-colors hover:bg-white/[.025] sm:grid-cols-[145px_1fr_auto] sm:items-center sm:gap-4 sm:px-2"><p className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">{showDay(show, en)} · {formattedDate(show, en)}<span className="ml-2 text-white/45">{show.time}</span></p><div><h3 className="text-sm font-semibold text-white">{showActivity(show.activity, en)}</h3><p className="text-xs text-white/55">{show.locationName}</p></div><Link href={localePath(locale, `/rezervari?locatie=${show.locationId}&data=${show.dateIso}&ora=${show.time}`)} className="inline-flex min-h-9 items-center text-xs font-semibold text-amber-200 transition hover:text-amber-100 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100">{reservationLabel(show, en)} →</Link></article>)}</div> : <p className="py-4 text-xs text-white/55">{en ? "This is the next scheduled performance for the selected restaurant." : "Acesta este următorul spectacol programat pentru filtrul selectat."}</p>}
  </div>;
}
