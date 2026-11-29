"use client";

import { useEffect, useState } from "react";
import { festivals } from "@/content/schedule";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** The year's festivals, with the current month and what's coming up highlighted */
export function Festivals({ heading = "Festivals through the year" }: { heading?: string }) {
  const [month, setMonth] = useState<number | null>(null);
  useEffect(() => setMonth(new Date().getMonth() + 1), []);
  const upcoming = (f: (typeof festivals)[number]) =>
    month !== null && f.months.some((m) => m === month || m === (month % 12) + 1);

  return (
    <section aria-labelledby="fest-title">
      <h2 id="fest-title" className="caps text-[1.5rem] tracking-[0.1em] text-forest-deep">
        {heading}
      </h2>
      <p className="mt-3 text-muted">
        Dates follow the Tamil calendar and change from year to year — this year’s exact dates are in the Ashram calendar.
      </p>

      {/* Year strip */}
      <ol aria-label="Months" className="mt-6 grid grid-cols-6 gap-1.5 sm:grid-cols-12">
        {MONTHS.map((m, i) => {
          const n = festivals.filter((f) => f.months.includes(i + 1)).length;
          return (
            <li
              key={m}
              aria-current={month === i + 1 ? "date" : undefined}
              className={`rounded-lg px-1 py-2 text-center text-sm ${month === i + 1 ? "bg-forest text-white" : n ? "bg-mist text-forest-deep" : "bg-paper text-muted"}`}
            >
              <span className="block font-semibold">{m}</span>
              <span className="block text-xs">{n ? `${n} festival${n > 1 ? "s" : ""}` : "–"}</span>
            </li>
          );
        })}
      </ol>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {festivals.map((f) => (
          <li
            key={f.name}
            className={`rounded-2xl border p-5 ${upcoming(f) ? "border-gold bg-ivory" : "border-line bg-white"}`}
          >
            <p className="eyebrow flex items-center gap-2 text-gold-ink">
              {f.when}
              {upcoming(f) && <span className="rounded-full bg-forest px-2 py-0.5 text-[0.65rem] text-white">Coming up</span>}
            </p>
            <h3 className="mt-2 font-serif text-[1.4rem] font-semibold text-forest-deep">{f.name}</h3>
            <p className="mt-1.5 leading-relaxed text-muted">{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
