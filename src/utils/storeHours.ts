import type { OpeningHourEntry } from '../types';

export interface StoreStatus {
  state: 'open' | 'closed' | 'pending';
  label: string;
}

function parseMinutes(hhmm: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim());
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

function format12Hour(hhmm: string): string {
  const mins = parseMinutes(hhmm);
  if (mins === null) return hhmm;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

/**
 * Evaluates live IST (Asia/Kolkata) open/closed status from structured opening hours.
 * Returns "pending" whenever no verified structured schedule is configured.
 */
export function getStoreStatus(
  openingHours: OpeningHourEntry[],
  now: Date = new Date()
): StoreStatus {
  const structured = openingHours.filter(
    (entry) =>
      Array.isArray(entry.daysOfWeek) &&
      entry.daysOfWeek.length > 0 &&
      entry.openTime &&
      entry.closeTime
  );

  if (structured.length === 0) {
    return { state: 'pending', label: 'Hours Pending Confirmation' };
  }

  // Convert current clock into Asia/Kolkata day-of-week & minutes-since-midnight
  const istParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const dayStr = istParts.find((p) => p.type === 'weekday')?.value ?? 'Sun';
  const hourStr = istParts.find((p) => p.type === 'hour')?.value ?? '0';
  const minStr = istParts.find((p) => p.type === 'minute')?.value ?? '0';

  const currentDay = weekdayMap[dayStr] ?? 0;
  const currentMins = (Number(hourStr) % 24) * 60 + Number(minStr);

  const todayEntry = structured.find((entry) =>
    entry.daysOfWeek!.includes(currentDay)
  );

  if (!todayEntry || !todayEntry.openTime || !todayEntry.closeTime) {
    return { state: 'closed', label: 'Closed Today' };
  }

  const openMins = parseMinutes(todayEntry.openTime);
  const closeMins = parseMinutes(todayEntry.closeTime);
  if (openMins === null || closeMins === null) {
    return { state: 'pending', label: 'Hours Pending Confirmation' };
  }

  const isOpen =
    closeMins >= openMins
      ? currentMins >= openMins && currentMins < closeMins
      : currentMins >= openMins || currentMins < closeMins;

  if (isOpen) {
    return {
      state: 'open',
      label: `Open Now · Closes ${format12Hour(todayEntry.closeTime)}`,
    };
  }

  return {
    state: 'closed',
    label: `Closed · Opens ${format12Hour(todayEntry.openTime)}`,
  };
}
