import { RestaurantLocation } from "@/data/locations";

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export function isTimeWithinHours(
  time: string,
  location: RestaurantLocation
): boolean {
  if (!/^\d{2}:\d{2}$/.test(time)) return false;
  return time >= location.hours.open && time <= location.hours.close;
}

export function getHoursForDate(dateIso: string, location: RestaurantLocation) {
  const holiday = getHolidayInfoForDate(dateIso, location);
  if (!holiday || holiday.isClosed) return null;
  const match = holiday.hours.match(/(\d{2}:\d{2})\s*[–-]\s*(\d{2}:\d{2})/);
  return match ? { open: match[1], close: match[2] } : null;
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
}): ReservationValidationResult {
  const errors: string[] = [];
  const holiday = getHolidayInfoForDate(input.date, input.location);
  const holidayHours = getHoursForDate(input.date, input.location);

  if (holiday?.isClosed) {
    errors.push(
      `Pe ${holiday.label}, ${input.location.shortName} nu primește rezervări standard (${holiday.hours}).`
    );
  } else if (holidayHours && (input.time < holidayHours.open || input.time > holidayHours.close)) {
    errors.push(
      `Ora ${input.time} este în afara programului special pentru ${input.location.shortName} (${holidayHours.open}–${holidayHours.close}).`
    );
  } else if (!holidayHours && !isTimeWithinHours(input.time, input.location)) {
    errors.push(
      `Ora ${input.time} este în afara programului pentru ${input.location.shortName} (${input.location.hours.open}–${input.location.hours.close}).`
    );
  }

  if (!input.fullName.trim()) {
    errors.push("Te rugăm să introduci numele persoanei pentru rezervare.");
  }

  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(input.date)
    ? Date.parse(`${input.date}T00:00:00Z`)
    : Number.NaN;
  if (!Number.isFinite(parsedDate) || input.date < new Date().toISOString().slice(0, 10)) {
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
