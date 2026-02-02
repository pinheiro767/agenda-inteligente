export type CalendarEvent = {
  id: string;
  title: string;
  dateISO: string; // "YYYY-MM-DD"
};

const KEY = "agenda_events";

function readAll(): CalendarEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CalendarEvent[];
  } catch {
    return [];
  }
}

function writeAll(events: CalendarEvent[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(events));
}

function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function eventsForDate(date: Date) {
  const iso = toISODate(date);
  return readAll().filter((e) => e.dateISO === iso);
}

export function addEvent(input: { title: string; date: Date }) {
  const all = readAll();
  const ev: CalendarEvent = {
    id: crypto.randomUUID(),
    title: input.title,
    dateISO: toISODate(input.date),
  };
  all.push(ev);
  writeAll(all);
  return ev;
}

export function removeEvent(id: string) {
  const all = readAll().filter((e) => e.id !== id);
  writeAll(all);
}
