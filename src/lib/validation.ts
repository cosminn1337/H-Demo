import { RestaurantLocation, type Weekday } from "@/data/locations";

const WEEKDAY_KEYS: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export function isTimeWithinHours(
  time: string,
  location: RestaurantLocation,
  dateIso?: string,
): boolean {
  if (!/^\d{2}:\d{2}$/.test(time)) return false;
  const serviceHours = dateIso ? getHoursForDate(dateIso, location) : location.hours;
  return Boolean(serviceHours && time >= serviceHours.open && time <= serviceHours.close);
}

export function getHoursForDate(dateIso: string, location: RestaurantLocation) {
  const holiday = getHolidayInfoForDate(dateIso, location);
  if (holiday) {
    if (holiday.isClosed) return null;
    const match = holiday.hours.match(/(\d{2}:\d{2})\s*[–-]\s*(\d{2}:\d{2})/);
    return match ? { open: match[1], close: match[2] } : null;
  }

  if (location.hours.weeklySchedule) {
    const dateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIso);
    if (!dateParts) return null;
    const [, year, month, day] = dateParts;
    const weekday = WEEKDAY_KEYS[new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))).getUTCDay()];
    return location.hours.weeklySchedule[weekday] ?? null;
  }

  return { open: location.hours.open, close: location.hours.close };
}

export function getHolidayInfoForDate(
  dateIso: string,
  location: RestaurantLocation
) {
  return location.holidaySchedule.find((item) => item.date === dateIso) ?? null;
}

export interface ReservationValidationResult {
  valid: boolean;
  errors: string[];
  shouldRedirectToEvents: boolean;
}

export function validateReservationInput(input: {
  location: RestaurantLocation;
  date: string;
  time: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  todayIso: string;
}): ReservationValidationResult {
  const errors: string[] = [];
  const holiday = getHolidayInfoForDate(input.date, input.location);
  const serviceHours = getHoursForDate(input.date, input.location);

  if (holiday?.isClosed) {
    errors.push(
      `Pe ${holiday.label}, ${input.location.shortName} nu primește rezervări standard (${holiday.hours}).`
    );
  } else if (serviceHours && (input.time < serviceHours.open || input.time > serviceHours.close)) {
    errors.push(
      `Ora ${input.time} este în afara programului${holiday ? " special" : ""} pentru ${input.location.shortName} (${serviceHours.open}–${serviceHours.close}).`
    );
  } else if (!serviceHours) {
    errors.push(`Nu am putut determina programul pentru ${input.location.shortName} în data selectată.`);
  }

  if (!input.fullName.trim()) {
    errors.push("Te rugăm să introduci numele persoanei pentru rezervare.");
  }

  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(input.date)
    ? Date.parse(`${input.date}T00:00:00Z`)
    : Number.NaN;
  if (!Number.isFinite(parsedDate) || input.date < input.todayIso) {
    errors.push("Alege o dată validă, începând de astăzi.");
  }

  if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > 60) {
    errors.push("Numărul de persoane trebuie să fie între 1 și 60.");
  }

  if (!isValidEmail(input.email)) {
    errors.push("Te rugăm să introduci o adresă de email validă.");
  }

  if (!isValidPhone(input.phone)) {
    errors.push("Te rugăm să introduci un număr de telefon valid.");
  }

  const shouldRedirectToEvents = input.guests >= 15;

  return {
    valid: errors.length === 0,
    errors,
    shouldRedirectToEvents,
  };
}
