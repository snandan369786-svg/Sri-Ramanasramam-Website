"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { daily, facilities, scheduleNote, type ScheduleItem } from "@/content/schedule";

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Minutes since midnight in Tiruvannamalai (IST, UTC+5:30) */
function istNow() {
  const d = new Date();
  return ((d.getUTCHours() * 60 + d.getUTCMinutes() + 330) % 1440 + 1440) % 1440;
}

export function fmt12(t: string) {
  const [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "pm" : "am";
  const hh = h % 12 || 12;
  return `${hh}:${String(m).padStart(2, "0")} ${ap}`;
}

/** Index of the item happening now (last one that has started) */
function currentIndex(now: number) {
  let idx = -1;
  daily.forEach((it, i) => {
    if (toMin(it.time) <= now) idx = i;
  });
  return idx;
}

export function useIstClock() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(istNow());
    const t = setInterval(() => setNow(istNow()), 30_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function NowAtAshram({ dark = false }: { dark?: boolean }) {
  const now = useIstClock();
  if (now === null) return <p className={dark ? "text-on-dark-muted" : "text-muted"}>&nbsp;</p>;
  const open = now >= toMin("05:30") && now < toMin("20:30");
  const i = currentIndex(now);
  const next = daily.find((d) => toMin(d.time) > now) ?? daily[0];
  const hh = Math.floor(now / 60);
  const clock = fmt12(`${hh}:${String(now % 60).padStart(2, "0")}`);
  return (
    <div aria-live="polite" className={dark ? "text-on-dark" : "text-ink"}>
      <p className={`flex items-center gap-2 text-sm ${dark ? "text-on-dark-muted" : "text-muted"}`}>
        <Clock aria-hidden className={`h-4 w-4 ${dark ? "text-gold-light" : "text-gold-ink"}`} />
        It is {clock} in Tiruvannamalai
      </p>
      <p className="mt-2 flex items-center gap-2 text-lg font-semibold">
        <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${open ? "bg-emerald-500" : "bg-gray-400"}`} />
        {open ? `The Ashram is open${i >= 0 ? ` · ${daily[i].title}` : ""}` : "The Ashram is closed for the night"}
      </p>
      <p className={`mt-1 ${dark ? "text-on-dark-muted" : "text-muted"}`}>
        Next: {next.title} at {fmt12(next.time)}
      </p>
    </div>
  );
}

function Row({ it, state }: { it: ScheduleItem; state: "past" | "now" | "next" | "later" }) {
  return (
    <li
      aria-current={state === "now" ? "time" : undefined}
      className={`grid grid-cols-[5.5rem_1fr] gap-4 rounded-xl px-4 py-3 sm:grid-cols-[6.5rem_1fr] ${
        state === "now" ? "bg-forest text-white" : state === "next" ? "bg-mist" : ""
      }`}
    >
      <span className={`font-semibold tabular-nums ${state === "now" ? "text-gold-light" : state === "past" ? "text-muted" : "text-forest"}`}>
        {fmt12(it.time)}
      </span>
      <span className={state === "past" ? "text-muted" : ""}>
        <span className="font-semibold">{it.title}</span>
        {it.until && <span> until {fmt12(it.until)}</span>}
        {(it.place || it.guestsOnly) && (
          <span className={`block text-sm ${state === "now" ? "text-on-dark-muted" : "text-muted"}`}>
            {[it.place, it.guestsOnly ? "Registered guests only" : null].filter(Boolean).join(" · ")}
          </span>
        )}
        {state === "now" && <span className="sr-only"> (happening now)</span>}
        {state === "next" && <span className="ml-2 rounded-full bg-gold-pale px-2 py-0.5 text-xs font-semibold text-gold-ink">Next</span>}
      </span>
    </li>
  );
}

export function DailySchedule() {
  const now = useIstClock();
  const cur = now === null ? -2 : currentIndex(now);
  const nextIdx = now === null ? -2 : daily.findIndex((d) => toMin(d.time) > now);
  return (
    <section aria-labelledby="daily-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="daily-title" className="caps text-[1.5rem] tracking-[0.1em] text-forest-deep">
          The day at the Ashram
        </h2>
      </div>
      <div className="mt-4 rounded-2xl border border-line bg-paper p-5">
        <NowAtAshram />
      </div>
      <ol className="mt-5 space-y-1">
        {daily.map((it, i) => (
          <Row
            key={i}
            it={it}
            state={now === null ? "later" : i === cur && now < toMin("20:30") ? "now" : i === nextIdx ? "next" : i < cur ? "past" : "later"}
          />
        ))}
      </ol>
      <p className="mt-4 text-[0.95rem] text-muted">{scheduleNote}</p>

      <h2 className="caps mt-14 text-[1.5rem] tracking-[0.1em] text-forest-deep">Opening hours</h2>
      <dl className="mt-5 divide-y divide-line rounded-2xl border border-line">
        {facilities.map((f) => (
          <div key={f.name} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[15rem_1fr]">
            <dt className="font-semibold text-forest-deep">{f.name}</dt>
            <dd className="text-muted">{f.hours}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
