"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

const TITLES: Record<string, string> = {
  calendar: "Calendar of events at Sri Ramanasramam",
  form: "Form",
};

/**
 * The Ashram's live tools (event calendar, sign-up and support forms,
 * journal archives) shown inside the page, so visitors stay on this site.
 */
export function EmbeddedApp({ src, kind, title, height }: { src: string; kind: string; title?: string; height?: number }) {
  const [loaded, setLoaded] = useState(false);
  const h = height ?? (kind === "calendar" ? 900 : 760);
  return (
    <div className="not-prose relative my-8 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-paper text-muted" aria-hidden>
          <Loader2 className="h-5 w-5 animate-spin text-forest" /> Loading…
        </div>
      )}
      <iframe
        src={src.replace(/[?&]zc_Focus=false/, "")}
        title={title ?? TITLES[kind] ?? "Embedded form"}
        onLoad={() => setLoaded(true)}
        loading="lazy"
        className="relative block w-full border-0"
        style={{ height: h }}
      />
    </div>
  );
}
