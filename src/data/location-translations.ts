import type { DiningZone, LocationId } from "@/data/locations";

export const LOCATION_HIGHLIGHTS_EN: Record<LocationId, Record<string, string>> = {
  uranus: {
    "Platouri de cărnuri": "Meat platters",
    "Terasă spațioasă": "Spacious terrace",
  },
  "oprea-soare": {
    "Concert pian & vioară": "Piano and violin performances",
    "Dansuri populare": "Folk dancing",
    "Mici & bere la draft": "Mici and draught beer",
  },
  "elena-lupescu": {
    "Muzică live cu Arya Band": "Live music with Arya Band",
    "Ideal pentru turiști": "Ideal for visitors",
    "Grătare pline": "Generous grilled dishes",
  },
  "palatul-mikes": {
    "Meniul Zilei Cluj": "Daily menu in Cluj",
    "Clădire barocă": "Baroque building",
    "Piața Muzeului": "Museum Square",
  },
};

const ZONE_LABELS_EN: Record<DiningZone, string> = {
  Salon: "Dining room",
  Terasă: "Terrace",
  Balcon: "Balcony",
};

export function translateZoneToEnglish(zone: DiningZone): string {
  return ZONE_LABELS_EN[zone];
}

export function translateHolidayLabelToEnglish(date: string): string {
  const parsedDate = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(parsedDate.getTime())) return date;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(parsedDate);
}

export function translateHolidayHoursToEnglish(hours: string): string {
  if (hours === "Închis") return "Closed";
  if (hours === "Petrecere privată Revelion") return "Private New Year's Eve event";
  return hours;
}

export function translateHolidayNameToEnglish(label: string): string {
  const match = /^(\d{1,2}) (decembrie|ianuarie)$/.exec(label);
  if (!match) return label;
  return `${match[1]} ${match[2] === "decembrie" ? "December" : "January"}`;
}

export function translateAddressToEnglish(address: string): string {
  return address
    .replaceAll("București", "Bucharest")
    .replaceAll("Piața Muzeului", "Museum Square")
    .replaceAll("Str.", "St.")
    .replaceAll("Bd.", "Blvd.")
    .replaceAll("nr.", "no.");
}
