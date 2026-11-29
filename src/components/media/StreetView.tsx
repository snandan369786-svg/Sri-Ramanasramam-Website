"use client";

import { useState } from "react";
import { Rotate3d } from "lucide-react";

/** Google Street View 360° scene, loaded on request */
export function StreetView({ src, caption }: { src: string; caption?: string }) {
  const [on, setOn] = useState(false);
  const label = caption?.replace(/ by Sri Ramanasramam$/i, "") || "360° view";
  return (
    <figure className="not-prose my-8">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-forest-deep">
        {on ? (
          <iframe src={src} title={`360° view: ${label}`} allowFullScreen loading="lazy" className="absolute inset-0 h-full w-full border-0" />
        ) : (
          <button
            type="button"
            onClick={() => setOn(true)}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-on-dark hover:bg-white/5"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-forest-deep">
              <Rotate3d aria-hidden className="h-7 w-7" />
            </span>
            <span className="text-lg font-semibold">Enter the 360° view<span className="sr-only">: {label}</span></span>
            <span className="text-sm text-on-dark-muted">Drag to look around · loads Google Street View</span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-center font-serif text-[1.1rem] italic text-muted">{label}</figcaption>
    </figure>
  );
}
