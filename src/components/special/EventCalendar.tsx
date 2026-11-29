"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarPlus, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { KIND_LABEL, downloadICS, events, formatDate, relative, todayIST, type AshramEvent, type EventKind } from "@/lib/events";

const KIND_STYLE: Record<EventKind, { dot: string; chip: string }> = {
  festival: { dot: "bg-gold", chip: "bg-gold-pale text-gold-ink" },
  devotee: { dot: "bg-forest", chip: "bg-mist text-forest-deep" },
  punarvasu: { dot: "bg-forest-soft/60", chip: "bg-paper text-muted ring-1 ring-line" },
};

type Lang = "en" | "ta";
const L = {
  en: {
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    filters: { all: "All events", festival: "Festivals", devotee: "Devotees’ days", punarvasu: "Punarvasu" },
    kind: KIND_LABEL,
    show: "Show", addAll: "Add all to my calendar", add: "Add to my calendar", comingUp: "Coming up",
    none: "The Ashram will publish the next dates soon.", calendar: "Calendar", view: "View", month: "Month", list: "List",
    prev: "Previous month", next: "Next month", eventsIn: "Events in", noEvents: "none",
    note: (years: string) => `Dates are from the Ashram’s calendar for ${years}. Dates for later years will be added by the Ashram as they are fixed.`,
    locale: "en-IN",
  },
  ta: {
    weekdays: ["திங்", "செவ்", "புத", "வியா", "வெள்", "சனி", "ஞாயி"],
    filters: { all: "அனைத்தும்", festival: "விழாக்கள்", devotee: "பக்தர் தினங்கள்", punarvasu: "புனர்பூசம்" },
    kind: { festival: "விழா", devotee: "பக்தர் தினம்", punarvasu: "புனர்பூசம்" } as Record<EventKind, string>,
    show: "காட்டு", addAll: "அனைத்தையும் என் நாட்காட்டியில் சேர்", add: "என் நாட்காட்டியில் சேர்", comingUp: "வரவிருப்பவை",
    none: "அடுத்த தேதிகளை ஆஸ்ரமம் விரைவில் வெளியிடும்.", calendar: "நாட்காட்டி", view: "பார்வை", month: "மாதம்", list: "பட்டியல்",
    prev: "முந்தைய மாதம்", next: "அடுத்த மாதம்", eventsIn: "நிகழ்வுகள்:", noEvents: "இல்லை",
    note: (years: string) => `தேதிகள் ஆஸ்ரம நாட்காட்டியிலிருந்து (${years}). அடுத்த ஆண்டுகளின் தேதிகள் முடிவானதும் சேர்க்கப்படும்.`,
    locale: "ta-IN",
  },
};
const FILTER_KEYS = ["all", "festival", "devotee", "punarvasu"] as const;

function AddButton({ e, label }: { e: AshramEvent; label: string }) {
  return (
    <button
      type="button"
      onClick={() => downloadICS([e], `${e.date}-${e.name.replace(/[^A-Za-z0-9]+/g, "-")}.ics`)}
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-forest/25 px-3 text-sm font-semibold text-forest-deep hover:border-forest hover:bg-mist"
    >
      <CalendarPlus aria-hidden className="h-4 w-4" />
      {label}<span className="sr-only">: {e.name}, {formatDate(e.date)}</span>
    </button>
  );
}

/** The Ashram's calendar: upcoming events, a month view and a list view */
export function EventCalendar({ lang = "en" }: { lang?: Lang }) {
  const t = L[lang];
  const fd = (iso: string, opts?: Intl.DateTimeFormatOptions) => formatDate(iso, opts, t.locale);
  const [today, setToday] = useState("2026-01-01");
  const [filter, setFilter] = useState<(typeof FILTER_KEYS)[number]>("all");
  const [view, setView] = useState<"month" | "list">("month");
  const [month, setMonth] = useState("2026-01"); // YYYY-MM

  useEffect(() => {
    const t = todayIST();
    setToday(t);
    // Start on the current month if it has data, else the first month with events
    const first = events[0]?.date.slice(0, 7) ?? t.slice(0, 7);
    const last = events[events.length - 1]?.date.slice(0, 7) ?? t.slice(0, 7);
    setMonth(t.slice(0, 7) < first ? first : t.slice(0, 7) > last ? last : t.slice(0, 7));
  }, []);

  const shown = useMemo(() => events.filter((e) => filter === "all" || e.kind === filter), [filter]);
  const next = shown.filter((e) => e.date >= today).slice(0, 4);

  const [y, m] = month.split("-").map(Number);
  const monthEvents = shown.filter((e) => e.date.startsWith(month));
  const firstDay = new Date(Date.UTC(y, m - 1, 1));
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const lead = (firstDay.getUTCDay() + 6) % 7; // Monday first
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);

  const months = [...new Set(events.map((e) => e.date.slice(0, 7)))];
  const mi = months.indexOf(month);
  const step = (d: number) => {
    const n = new Date(Date.UTC(y, m - 1 + d, 1)).toISOString().slice(0, 7);
    setMonth(n);
  };
  const monthName = fd(`${month}-01`, { month: "long", year: "numeric" });
  const years = [...new Set(events.map((e) => e.date.slice(0, 4)))];

  return (
    <div className="space-y-14">
      {/* Filters + downloads */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label={t.show} className="flex flex-wrap gap-2">
          {FILTER_KEYS.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={filter === k}
              onClick={() => setFilter(k)}
              className={`min-h-10 rounded-full px-4 text-[0.92rem] font-semibold ${filter === k ? "bg-forest text-white" : "bg-paper text-forest-deep ring-1 ring-line hover:bg-mist"}`}
            >
              {t.filters[k]}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => downloadICS(shown, "sri-ramanasramam-calendar.ics")}
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-forest px-4 text-[0.92rem] font-semibold text-white hover:bg-forest-deep"
        >
          <Download aria-hidden className="h-4 w-4" /> {t.addAll}
        </button>
      </div>

      {/* Coming up */}
      <section aria-labelledby="next-title">
        <h2 id="next-title" className="caps text-[1.5rem] tracking-[0.1em] text-forest-deep">
          {t.comingUp}
        </h2>
        {next.length ? (
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {next.map((e, i) => (
              <li key={e.date + e.name} className={`rounded-2xl border p-5 ${i === 0 ? "border-gold bg-ivory" : "border-line bg-white"}`}>
                <p className="flex flex-wrap items-center gap-2">
                  <span className="eyebrow text-gold-ink">{fd(e.date, { weekday: "short", day: "numeric", month: "long" })}</span>
                  {lang === "en" && relative(e.date) && <span className="rounded-full bg-forest px-2 py-0.5 text-xs font-semibold text-white">{relative(e.date)}</span>}
                </p>
                <h3 className="mt-2 font-serif text-[1.45rem] font-semibold leading-tight text-forest-deep">{e.name}</h3>
                <p className="mt-1 text-sm text-muted">{t.kind[e.kind]}</p>
                <div className="mt-4">
                  <AddButton e={e} label={t.add} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-muted">{t.none}</p>
        )}
      </section>

      {/* Month / list */}
      <section aria-labelledby="cal-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="cal-title" className="caps text-[1.5rem] tracking-[0.1em] text-forest-deep">
            {years.length === 1 ? `${t.calendar} ${years[0]}` : t.calendar}
          </h2>
          <div role="group" aria-label={t.view} className="flex rounded-full bg-paper p-1 ring-1 ring-line">
            {(["month", "list"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`min-h-10 rounded-full px-4 text-sm font-semibold ${view === v ? "bg-white text-forest-deep shadow-sm" : "text-muted"}`}
              >
                {v === "month" ? t.month : t.list}
              </button>
            ))}
          </div>
        </div>

        {view === "month" ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-line">
            <div className="flex items-center justify-between bg-forest-deep px-3 py-2 text-on-dark">
              <button type="button" onClick={() => step(-1)} disabled={mi <= 0 && month <= months[0]} className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10 disabled:opacity-30">
                <ChevronLeft aria-hidden className="h-5 w-5" />
                <span className="sr-only">{t.prev}</span>
              </button>
              <p className="caps text-[1.1rem] tracking-[0.12em]" aria-live="polite">
                {monthName}
              </p>
              <button type="button" onClick={() => step(1)} disabled={month >= months[months.length - 1]} className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10 disabled:opacity-30">
                <ChevronRight aria-hidden className="h-5 w-5" />
                <span className="sr-only">{t.next}</span>
              </button>
            </div>
            <table className="w-full table-fixed border-collapse">
              <caption className="sr-only">
                {t.eventsIn} {monthName}: {monthEvents.length ? monthEvents.map((e) => `${fd(e.date, { day: "numeric", month: "long" })}, ${e.name}`).join("; ") : t.noEvents}
              </caption>
              <thead>
                <tr>
                  {t.weekdays.map((d) => (
                    <th key={d} scope="col" className="border-b border-line bg-paper py-2 text-center text-xs font-semibold uppercase tracking-wider text-muted">
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody aria-hidden>
                {Array.from({ length: cells.length / 7 }, (_, r) => (
                  <tr key={r}>
                    {cells.slice(r * 7, r * 7 + 7).map((day, c) => {
                      const iso = day ? `${month}-${String(day).padStart(2, "0")}` : "";
                      const dayEvents = day ? monthEvents.filter((e) => e.date === iso) : [];
                      const isToday = iso === today;
                      return (
                        <td key={c} className={`h-20 border-b border-r border-line p-1 align-top last:border-r-0 sm:h-28 sm:p-1.5 ${day ? "bg-white" : "bg-paper/60"}`}>
                          {day && (
                            <>
                              <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm ${isToday ? "bg-forest font-bold text-white" : "text-ink"}`}>{day}</span>
                              <ul className="mt-0.5 space-y-0.5">
                                {dayEvents.map((e) => (
                                  <li key={e.name} className={`truncate rounded px-1 text-[0.68rem] leading-tight sm:text-[0.74rem] ${KIND_STYLE[e.kind].chip}`} title={e.name}>
                                    {e.name}
                                  </li>
                                ))}
                              </ul>
                            </>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <ol className="mt-5 divide-y divide-line rounded-2xl border border-line">
            {shown.map((e) => (
              <li key={e.date + e.name} className={`flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3.5 ${e.date < today ? "opacity-60" : ""}`}>
                <span className="w-40 shrink-0 text-[0.95rem] font-semibold tabular-nums text-forest">{fd(e.date, { day: "numeric", month: "short", year: "numeric", weekday: "short" })}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${KIND_STYLE[e.kind].dot}`} />
                    <span className="font-semibold text-ink">{e.name}</span>
                  </span>
                  <span className="ml-4 text-sm text-muted">{t.kind[e.kind]}</span>
                </span>
                {e.date >= today && <AddButton e={e} label={t.add} />}
              </li>
            ))}
          </ol>
        )}
        <p className="mt-4 text-sm text-muted">
          {t.note(years.join(lang === "ta" ? ", " : " and "))}
        </p>
      </section>
    </div>
  );
}
