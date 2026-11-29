"use client";

import type { Era } from "@/content/lifeInPictures";

/** Sticky jump links between the eras; highlights the era being read */
export function EraNav({ eras, activeEra }: { eras: Era[]; activeEra: string }) {
  return (
    <nav aria-label="Eras of Bhagavan’s life" className="sticky top-[120px] z-20 mx-auto mt-10 w-fit max-w-full xl:top-[124px]">
      <ol className="flex gap-1 overflow-x-auto rounded-full bg-white/95 p-1.5 shadow-[0_10px_30px_-14px_rgba(18,58,39,0.45)] ring-1 ring-line backdrop-blur">
        {eras.map((e) => {
          const on = activeEra === e.key;
          return (
            <li key={e.key} className="shrink-0">
              <a
                href={`#era-${e.key}`}
                aria-current={on ? "location" : undefined}
                className={`flex min-h-11 flex-col justify-center rounded-full px-4 text-center leading-tight transition-colors sm:px-5 ${
                  on ? "bg-forest text-white" : "text-forest-deep hover:bg-mist"
                }`}
              >
                <span className="text-[0.92rem] font-semibold">{e.title}</span>
                <span className={`text-[0.7rem] ${on ? "text-on-dark-muted" : "text-muted"}`}>{e.years}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
