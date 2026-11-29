import data from "@/content/events/events.json";

/* The Ashram's calendar of events. Dates live in src/content/events/events.json
   and can be edited by staff in the site editor (/keystatic). */

export type EventKind = "festival" | "devotee" | "punarvasu";
export type AshramEvent = { date: string; name: string; kind: EventKind };

export const events: AshramEvent[] = (data.events as AshramEvent[])
  .slice()
  .sort((a, b) => a.date.localeCompare(b.date));

export const KIND_LABEL: Record<EventKind, string> = {
  festival: "Festival",
  devotee: "Devotee’s day",
  punarvasu: "Punarvasu",
};

/** Today's date in Tiruvannamalai (IST) as YYYY-MM-DD */
export function todayIST(): string {
  const d = new Date(Date.now() + 330 * 60_000);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
}

export function upcoming(n = 5, kinds?: EventKind[]) {
  const today = todayIST();
  return events.filter((e) => e.date >= today && (!kinds || kinds.includes(e.kind))).slice(0, n);
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" }, locale = "en-IN") {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(locale, opts);
}

export function relative(iso: string) {
  const d = daysBetween(todayIST(), iso);
  if (d === 0) return "Today";
  if (d === 1) return "Tomorrow";
  if (d > 1) return `In ${d} days`;
  return null;
}

/* ── iCalendar (.ics) export: "Add to my calendar" ─────────────────────── */

function icsDate(iso: string, plusDays = 0) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + plusDays);
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}

function icsEscape(s: string) {
  return s.replace(/[\\,;]/g, (c) => `\\${c}`);
}

export function toICS(list: AshramEvent[]) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sri Ramanasramam//Calendar//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:Sri Ramanasramam",
    ...list.flatMap((e) => [
      "BEGIN:VEVENT",
      `UID:${e.date}-${e.name.replace(/[^A-Za-z0-9]/g, "")}@gururamana.org`,
      `DTSTAMP:${icsDate(e.date)}T000000Z`,
      `DTSTART;VALUE=DATE:${icsDate(e.date)}`,
      `DTEND;VALUE=DATE:${icsDate(e.date, 1)}`,
      `SUMMARY:${icsEscape(e.name)}`,
      `DESCRIPTION:${icsEscape(`${KIND_LABEL[e.kind]} at Sri Ramanasramam\\, Tiruvannamalai`)}`,
      "LOCATION:Sri Ramanasramam\\, Tiruvannamalai",
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export function downloadICS(list: AshramEvent[], filename: string) {
  const blob = new Blob([toICS(list)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
