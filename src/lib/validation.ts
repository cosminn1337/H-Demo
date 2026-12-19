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
  email: string;
  phone: string;
}): ReservationValidationResult {
  const errors: string[] = [];
  const holiday = getHolidayInfoForDate(input.date, input.location);

  if (holiday?.isClosed) {
    errors.push(
      `Pe ${holiday.label}, ${input.location.shortName} nu primește rezervări standard (${holiday.hours}).`
    );
  } else if (!isTimeWithinHours(input.time, input.location)) {
    errors.push(
      `Ora ${input.time} este în afara programului pentru ${input.location.shortName} (${input.location.hours.open}–${input.location.hours.close}).`
    );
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