"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Radio } from "lucide-react";

const STREAM = "https://us2new.listen2myradio.com:2199/listen.php?port=10088&type=s2&mount=/stream";

/** Voice of Arunachala — the Ashram's live internet radio, played natively */
export function RadioPlayer({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "playing" | "error">("idle");

  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent).detail !== "radio") ref.current?.pause();
    };
    window.addEventListener("ramana-audio-play", onOther);
    return () => window.removeEventListener("ramana-audio-play", onOther);
  }, []);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (state === "playing" || state === "loading") {
      a.pause();
      a.removeAttribute("src");
      a.load();
      setState("idle");
      return;
    }
    setState("loading");
    a.src = STREAM;
    a.play().catch(() => setState("error"));
  };

  return (
    <div
      className={`not-prose flex items-center gap-4 rounded-2xl bg-forest-deep text-on-dark ${compact ? "p-4" : "my-8 p-5 sm:p-6"}`}
    >
      <audio
        ref={ref}
        preload="none"
        onPlaying={() => {
          setState("playing");
          window.dispatchEvent(new CustomEvent("ramana-audio-play", { detail: "radio" }));
        }}
        onError={() => state !== "idle" && setState("error")}
      />
      <button
        type="button"
        onClick={toggle}
        className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-forest-deep hover:bg-mist"
      >
        {state === "playing" || state === "loading" ? (
          <Pause aria-hidden className="h-6 w-6 fill-current" />
        ) : (
          <Play aria-hidden className="ml-1 h-6 w-6 fill-current" />
        )}
        <span className="sr-only">{state === "playing" ? "Stop the radio" : "Listen live to Voice of Arunachala"}</span>
      </button>
      <div className="min-w-0" aria-live="polite">
        <p className="flex items-center gap-2 font-semibold">
          <Radio aria-hidden className="h-4 w-4 text-gold-light" /> Voice of Arunachala
          {state === "playing" && (
            <span className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-red-600 px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-white">
              <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> Live
            </span>
          )}
        </p>
        <p className="text-sm text-on-dark-muted">
          {state === "loading"
            ? "Connecting…"
            : state === "error"
              ? "The station could not be reached. Please try again later."
              : "Chants, songs and readings from Sri Ramanasramam, 24 hours a day"}
        </p>
      </div>
    </div>
  );
}
