export interface SlotDefinition {
  id: string;
  label: string;
}

export const SLOTS: SlotDefinition[] = [
  { id: '08:00', label: '8:00 AM - 10:00 AM' },
  { id: '10:00', label: '10:00 AM - 12:00 PM' },
  { id: '12:00', label: '12:00 PM - 2:00 PM' },
  { id: '14:00', label: '2:00 PM - 4:00 PM' },
  { id: '16:00', label: '4:00 PM - 6:00 PM' },
  { id: '18:00', label: '6:00 PM - 8:00 PM' },
];

export const SLOT_CAPACITY = 3;
export const BOOKING_WINDOW_DAYS = 14;

export function getSlot(slotId: string): SlotDefinition | undefined {
  return SLOTS.find((slot) => slot.id === slotId);
}

export function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Returns today's date key in the server's local timezone. */
export function todayKey(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function addDaysKey(days: number): string {
  const now = new Date();
  now.setDate(now.getDate() + days);
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function isWithinBookingWindow(dateKey: string): boolean {
  const today = todayKey();
  const last = addDaysKey(BOOKING_WINDOW_DAYS);
  return dateKey >= today && dateKey <= last;
}

export function listBookableDates(): string[] {
  return Array.from({ length: BOOKING_WINDOW_DAYS + 1 }, (_, index) => addDaysKey(index));
}
