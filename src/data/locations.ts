export type LocationId =
  | "uranus"
  | "oprea-soare"
  | "elena-lupescu"
  | "palatul-mikes";

export type CityName = "București" | "Cluj-Napoca";

export type DiningZone = "Salon" | "Terasă" | "Balcon";
export type Weekday = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";

export interface OpeningHours { open: string; close: string }

export interface HolidayScheduleItem {
  date: string; // format ISO: YYYY-MM-DD
  label: string;
  hours: string; // ex: "08:00 - 23:00" sau "Închis"
  isClosed?: boolean;
}

export interface RestaurantLocation {
  id: LocationId;
  city: CityName;
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  eventManager?: {
    name: string;
    phone: string;
    email: string;
  };
  hours: {
    open: string; // HH:mm
    close: string; // HH:mm
    display: string;
    weeklySchedule?: Partial<Record<Weekday, OpeningHours>>;
  };
  holidaySchedule: HolidayScheduleItem[];
  zones: DiningZone[];
  highlights: string[];
  capacityEvents: number;
}

export const LOCATIONS: RestaurantLocation[] = [
  {
    id: "uranus",
    city: "București",
    name: "Hanu' Berarilor Uranus",
    shortName: "Uranus",
    tagline: "Fostul Becker Brau — berărie gastronomică cu atmosferă de taraf.",
    address: "Calea Rahovei, nr. 157A, București",
    phone: "+40 736 007 005",
    email: "hanuberarilor.uranus@citygrill.ro",
    eventManager: {
      name: "Preda Adrian",
      phone: "+40 724 327 136",
      email: "evenimente.hanuberarilor.uranus@citygrill.ro",
    },
    hours: {
      open: "08:00",
      close: "23:59",
      display: "Luni – Duminică: 08:00 – 24:00",
    },
    holidaySchedule: [
      { date: "2026-12-23", label: "23 decembrie", hours: "08:00 – 23:00" },
      { date: "2026-12-24", label: "24 decembrie", hours: "Închis", isClosed: true },
      { date: "2026-12-25", label: "25 decembrie", hours: "Închis", isClosed: true },
      { date: "2026-12-26", label: "26 decembrie", hours: "10:00 – 24:00" },
      { date: "2026-12-31", label: "31 decembrie", hours: "Petrecere privată Revelion", isClosed: true },
      { date: "2027-01-01", label: "1 ianuarie", hours: "Închis", isClosed: true },
      { date: "2027-01-02", label: "2 ianuarie", hours: "12:00 – 24:00" },
    ],
    zones: ["Salon", "Terasă", "Balcon"],
    highlights: ["Taraful Andrei Racu Band", "Platouri de cărnuri", "Terasă spațioasă"],
    capacityEvents: 220,
  },
  {
    id: "oprea-soare",
    city: "București",
    name: "Hanu' Berarilor Casa Oprea Soare",
    shortName: "Casa Oprea Soare",
    tagline: "Arhitectură istorică și grădină relaxantă în inima Capitalei.",
    address: "Str. Poenaru Bordea, nr. 2, București",
    phone: "+40 729 400 800",
    email: "hanuberarilor.soare@citygrill.ro",
    eventManager: {
      name: "Daniel Gheorghe",
      phone: "+40 723 600 386",
      email: "evenimente.hanuberarilor.soare@citygrill.ro",
    },
    hours: {
      open: "08:00",
      close: "23:59",
      display: "Luni – Duminică: 08:00 – 24:00",
    },
    holidaySchedule: [
      { date: "2026-12-24", label: "24 decembrie", hours: "08:00 – 18:00" },
      { date: "2026-12-25", label: "25 decembrie", hours: "Închis", isClosed: true },
      { date: "2026-12-26", label: "26 decembrie", hours: "10:00 – 24:00" },
      { date: "2026-12-31", label: "31 decembrie", hours: "Petrecere privată Revelion", isClosed: true },
      { date: "2027-01-01", label: "1 ianuarie", hours: "Închis", isClosed: true },
      { date: "2027-01-02", label: "2 ianuarie", hours: "12:00 – 24:00" },
    ],
    zones: ["Salon", "Terasă"],
    highlights: ["Concert pian & vioară", "Dansuri populare", "Mici & bere la draft"],
    capacityEvents: 180,
  },
  {
    id: "elena-lupescu",
    city: "București",
    name: "Hanu' Berarilor Casa Elena Lupescu",
    shortName: "Casa Elena Lupescu",
    tagline: "Berărie gastronomică emblematică pe Bd. Pache Protopopescu.",
    address: "Bd. Pache Protopopescu, nr. 51, București",
    phone: "+40 725 008 005",
    email: "hanuberarilor.lupescu@citygrill.ro",
    eventManager: {
      name: "Claudia Dondea",
      phone: "+40 799 556 760",
      email: "evenimente.hanuberarilor.lupescu@citygrill.ro",
    },
    hours: {
      open: "08:00",
      close: "23:00",
      display: "Dum–Mie: 08:00–23:00 · Joi–Sâm: 08:00–24:00",
      weeklySchedule: {
        sunday: { open: "08:00", close: "23:00" }, monday: { open: "08:00", close: "23:00" },
        tuesday: { open: "08:00", close: "23:00" }, wednesday: { open: "08:00", close: "23:00" },
        thursday: { open: "08:00", close: "24:00" }, friday: { open: "08:00", close: "24:00" },
        saturday: { open: "08:00", close: "24:00" },
      },
    },
    holidaySchedule: [
      { date: "2026-12-24", label: "24 decembrie", hours: "Închis", isClosed: true },
      { date: "2026-12-25", label: "25 decembrie", hours: "Închis", isClosed: true },
      { date: "2026-12-26", label: "26 decembrie", hours: "10:00 – 24:00" },
      { date: "2026-12-31", label: "31 decembrie", hours: "Închis", isClosed: true },
      { date: "2027-01-01", label: "1 ianuarie", hours: "12:00 – 24:00" },
      { date: "2027-01-02", label: "2 ianuarie", hours: "08:00 – 24:00" },
    ],
    zones: ["Salon", "Terasă"],
    highlights: ["Muzică live cu Arya Band", "Ideal pentru turiști", "Grătare pline"],
    capacityEvents: 160,
  },
  {
    id: "palatul-mikes",
    city: "Cluj-Napoca",
    name: "Hanu' Berarilor Palatul Mikes",
    shortName: "Palatul Mikes Cluj",
    tagline: "Farmec baroc în Piața Muzeului din inima Clujului.",
    address: "Piața Muzeului, nr. 4, Cluj-Napoca",
    phone: "+40 736 368 691",
    email: "hanuberarilor.mikes@citygrill.ro",
    hours: {
      open: "11:00",
      close: "23:00",
      display: "Dum–Joi: 11:00–23:00 · Vin–Sâm: 11:00–24:00",
      weeklySchedule: {
        sunday: { open: "11:00", close: "23:00" }, monday: { open: "11:00", close: "23:00" },
        tuesday: { open: "11:00", close: "23:00" }, wednesday: { open: "11:00", close: "23:00" },
        thursday: { open: "11:00", close: "23:00" }, friday: { open: "11:00", close: "24:00" },
        saturday: { open: "11:00", close: "24:00" },
      },
    },
    holidaySchedule: [
      { date: "2026-12-23", label: "23 decembrie", hours: "11:00 – 23:00" },
      { date: "2026-12-24", label: "24 decembrie", hours: "Închis", isClosed: true },
      { date: "2026-12-25", label: "25 decembrie", hours: "Închis", isClosed: true },
      { date: "2026-12-26", label: "26 decembrie", hours: "12:00 – 23:00" },
      { date: "2026-12-31", label: "31 decembrie", hours: "Închis", isClosed: true },
      { date: "2027-01-01", label: "1 ianuarie", hours: "Închis", isClosed: true },
      { date: "2027-01-02", label: "2 ianuarie", hours: "12:00 – 23:00" },
    ],
    zones: ["Salon", "Terasă"],
    highlights: ["Meniul Zilei Cluj", "Clădire barocă", "Piața Muzeului"],
    capacityEvents: 140,
  },
];

export function getLocationById(id: LocationId): RestaurantLocation {
  return LOCATIONS.find((loc) => loc.id === id) ?? LOCATIONS[0];
}
