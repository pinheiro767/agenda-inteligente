import type { CalendarEvent } from "@/lib/calendar/eventsStore";

function escapeText(s: string) {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function toIcsDate(iso: string) {
  // "YYYY-MM-DD" -> "YYYYMMDD"
  return iso.replaceAll("-", "");
}

export function makeIcs(events: CalendarEvent[]) {
  const now = new Date();
  const dtstamp =
    now
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z"); // ex: 20260201T120000Z

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Agenda PWA//PT-BR//EN",
    "CALSCALE:GREGORIAN",
  ];

  for (const ev of events) {
    const d = toIcsDate(ev.dateISO);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${ev.id}@agenda-pwa`,
      `DTSTAMP:${dtstamp}`,
      `SUMMARY:${escapeText(ev.title)}`,
      `DTSTART;VALUE=DATE:${d}`,
      `DTEND;VALUE=DATE:${d}`,
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");

  // ICS precisa CRLF
  return lines.join("\r\n");
}

export function downloadIcs(content: string, filename = "agenda.ics") {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();

  URL.revokeObjectURL(url);
}
