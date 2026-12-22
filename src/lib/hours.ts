// Opening hours, in the shop's own time zone. Minutes are counted from midnight.
export const SHOP_TIME_ZONE = "America/New_York";

export interface DayHours {
  day: string;
  open: number | null;
  close: number | null;
}

// Index 0 is Sunday, matching Date#getDay.
export const weeklyHours: readonly DayHours[] = [
  { day: "Sunday", open: null, close: null },
  { day: "Monday", open: 9 * 60, close: 17 * 60 },
  { day: "Tuesday", open: 9 * 60, close: 17 * 60 },
  { day: "Wednesday", open: 9 * 60, close: 17 * 60 },
  { day: "Thursday", open: 9 * 60, close: 17 * 60 },
  { day: "Friday", open: 9 * 60, close: 17 * 60 },
  { day: "Saturday", open: 9 * 60, close: 12 * 60 },
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function formatMinutes(minutes: number): string {
  const hour24 = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${hour24 < 12 ? "am" : "pm"}`;
}

export function formatDayHours(hours: DayHours): string {
  if (hours.open === null || hours.close === null) return "Closed";
  return `${formatMinutes(hours.open)} – ${formatMinutes(hours.close)}`;
}

export interface ShopStatus {
  isOpen: boolean;
  /** 0 = Sunday, in the shop's time zone. */
  dayIndex: number;
  /** Short sentence such as "Open now · closes 5:00 pm". */
  label: string;
}

export function getShopStatus(now: Date): ShopStatus {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SHOP_TIME_ZONE,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const read = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const dayIndex = Math.max(0, WEEKDAYS.indexOf(read("weekday")));
  const minutes = Number(read("hour")) * 60 + Number(read("minute"));

  const today = weeklyHours[dayIndex];
  if (today && today.open !== null && today.close !== null) {
    if (minutes >= today.open && minutes < today.close) {
      return { isOpen: true, dayIndex, label: `Open now · closes ${formatMinutes(today.close)}` };
    }
    if (minutes < today.open) {
      return { isOpen: false, dayIndex, label: `Closed · opens ${formatMinutes(today.open)} today` };
    }
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const next = weeklyHours[(dayIndex + offset) % 7];
    if (next && next.open !== null) {
      const when = offset === 1 ? "tomorrow" : next.day;
      return { isOpen: false, dayIndex, label: `Closed · opens ${formatMinutes(next.open)} ${when}` };
    }
  }
  return { isOpen: false, dayIndex, label: "Closed" };
}
