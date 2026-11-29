/**
 * Mentoring opens every Saturday and Sunday, 13.00–15.00 WIB. Slots are generated from this
 * rule, so nothing has to be entered by hand. Firestore only records which ones are taken.
 * To close a date, create `slots/weekend-YYYY-MM-DD` with `booked: true`.
 */
export const SCHEDULE = {
  /** 6 = Saturday, 0 = Sunday */
  days: [6, 0],
  /** No session before this date (YYYY-MM-DD) */
  firstDate: "2026-12-01",
  startHour: 13,
  endHour: 15,
  /** How far ahead dates can be booked */
  weeksAhead: 8,
  /** Shortest time between booking and the session */
  noticeHours: 24,
  timeZone: "Asia/Jakarta",
};

/** WIB is UTC+7 all year. */
const OFFSET_HOURS = 7;
const HOUR = 3_600_000;
const PREFIX = "weekend-";

/** The moment a session starts on a date written as YYYY-MM-DD. */
function startOn(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, SCHEDULE.startHour - OFFSET_HOURS));
}

export function startOfSlot(id: string) {
  const date = id.startsWith(PREFIX) ? id.slice(PREFIX.length) : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Unknown slot: ${id}`);
  return startOn(date);
}

export function upcomingSlots(now = new Date()) {
  // Shifting by the offset lets the UTC getters read the calendar date in WIB
  const today = new Date(now.getTime() + OFFSET_HOURS * HOUR);
  const slots: { id: string; start: Date }[] = [];

  for (let ahead = 0; ahead <= SCHEDULE.weeksAhead * 7; ahead++) {
    const day = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + ahead));
    if (!SCHEDULE.days.includes(day.getUTCDay())) continue;

    const date = day.toISOString().slice(0, 10);
    const start = startOn(date);
    if (date >= SCHEDULE.firstDate && start.getTime() - now.getTime() >= SCHEDULE.noticeHours * HOUR) {
      slots.push({ id: PREFIX + date, start });
    }
  }
  return slots;
}
