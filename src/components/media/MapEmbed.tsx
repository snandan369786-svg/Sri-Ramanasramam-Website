"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";

export const MAPS = {
  view: "https://www.google.com/maps/search/?api=1&query=Sri+Ramanasramam+Tiruvannamalai",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Sri+Ramanasramam+Tiruvannamalai",
  embed: "https://maps.google.com/maps?hl=en&q=Sri%20Ramanasramam%2C%20Tiruvannamalai&z=15&output=embed",
};

/** Google Map that loads only on request (no third-party requests until then) */
export function MapEmbed() {
  const [on, setOn] = useState(false);
  return (
    <div className="not-prose my-8">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-mist sm:aspect-[16/8]">
        {on ? (
          <iframe
            src={MAPS.embed}
            title="Map showing Sri Ramanasramam, Tiruvannamalai"
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <button
            type="button"
            onClick={() => setOn(true)}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_40%,#ffffff,#e8f1eb)] text-forest-deep"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest text-white shadow-lg">
              <MapPin aria-hidden className="h-7 w-7" />
            </span>
            <span className="text-lg font-semibold">Show the map</span>
            <span className="text-sm text-muted">Loads Google Maps</span>
          </button>
        )}
      </div>
      <p className="mt-3 flex flex-wrap gap-3">
        <a
          href={MAPS.directions}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 font-semibold text-white hover:bg-forest-deep"
        >
          <Navigation aria-hidden className="h-4 w-4" />
          Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
        </a>
      </p>
    </div>
  );
}
