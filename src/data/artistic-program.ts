import type { LocationId, Weekday } from "@/data/locations";

export interface ArtisticPerformance {
  weekday: Weekday;
  dayLabel: string;
  time: string;
  activity: string;
}

interface ArtisticSchedule {
  locationId: LocationId;
  name: string;
  note: string;
  performances: ArtisticPerformance[];
}

export interface DatedArtisticPerformance extends ArtisticPerformance {
  locationId: LocationId;
  locationName: string;
}

export const ARTISTIC_PROGRAM: ArtisticSchedule[] = [
  {
    locationId: "oprea-soare",
    name: "Casa Oprea Soare",
    note: "Pian, vioară și dansuri populare",
    performances: [
      { weekday: "tuesday", dayLabel: "Marți", time: "19:30", activity: "Pian și Vioară" },
      { weekday: "wednesday", dayLabel: "Miercuri", time: "20:30", activity: "Dansuri Populare" },
      { weekday: "thursday", dayLabel: "Joi", time: "19:30", activity: "Pian și Vioară" },
      { weekday: "saturday", dayLabel: "Sâmbătă", time: "20:30", activity: "Dansuri Populare" },
    ],
  },
  {
    locationId: "elena-lupescu",
    name: "Casa Elena Lupescu",
    note: "Muzică live în seri alese",
    performances: [
      { weekday: "wednesday", dayLabel: "Miercuri", time: "19:30", activity: "Gheorghe Eduard" },
      { weekday: "thursday", dayLabel: "Joi", time: "19:30", activity: "Pian" },
      { weekday: "friday", dayLabel: "Vineri", time: "19:30", activity: "Arya Band" },
      { weekday: "sunday", dayLabel: "Duminică", time: "14:30", activity: "Pian" },
    ],
  },
  {
    locationId: "uranus",
    name: "Uranus",
    note: "Taraful Andrei Racu Band",
    performances: [
      { weekday: "thursday", dayLabel: "Joi", time: "19:30", activity: "Taraful Andrei Racu Band" },
      { weekday: "friday", dayLabel: "Vineri", time: "19:30", activity: "Taraful Andrei Racu Band" },
      { weekday: "saturday", dayLabel: "Sâmbătă", time: "19:30", activity: "Taraful Andrei Racu Band" },
      { weekday: "sunday", dayLabel: "Duminică", time: "14:30", activity: "Program de Prânz" },
    ],
  },
];

const WEEKDAY_KEYS: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

export function getPerformancesForDate(dateIso: string): DatedArtisticPerformance[] {
  const dateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIso);
  if (!dateParts) return [];
  const [, year, month, day] = dateParts;
  const weekday = WEEKDAY_KEYS[new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))).getUTCDay()];
  return ARTISTIC_PROGRAM.flatMap((schedule) => schedule.performances
    .filter((performance) => performance.weekday === weekday && performance.activity !== "program de prânz")
    .map((performance) => ({ ...performance, locationId: schedule.locationId, locationName: schedule.name })));
}

export function hasArtisticPerformance(locationId: LocationId, dateIso: string, time: string): boolean {
  const dateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIso);
  if (!dateParts) return false;
  const [, year, month, day] = dateParts;
  const weekday = WEEKDAY_KEYS[new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))).getUTCDay()];
  return ARTISTIC_PROGRAM.some((schedule) => schedule.locationId === locationId && schedule.performances.some((performance) => performance.weekday === weekday && performance.time === time));
}
