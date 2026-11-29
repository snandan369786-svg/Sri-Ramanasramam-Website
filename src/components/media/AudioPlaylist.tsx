"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Download, Pause, Play, SkipBack, SkipForward } from "lucide-react";

type Track = { title: string; src: string };

function fmt(s: number) {
  if (!Number.isFinite(s)) return "–:––";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

function prettyTitle(t: string) {
  // "12arunachala_aksharamanamalai" → "Arunachala Aksharamanamalai"
  if (/[_]|^\d/.test(t) && !/\s/.test(t)) {
    return t
      .replace(/^\d+/, "")
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim();
  }
  return t;
}

/**
 * One player per playlist. Only one playlist plays at a time across the
 * page: starting one pauses any other. Fully keyboard operable.
 */
export function AudioPlaylist({ tracks, title }: { tracks: Track[]; title?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const id = useId();

  // Pause when another player on the page starts
  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent).detail !== id) audioRef.current?.pause();
    };
    window.addEventListener("ramana-audio-play", onOther);
    return () => window.removeEventListener("ramana-audio-play", onOther);
  }, [id]);

  const play = (i: number) => {
    const a = audioRef.current;
    if (!a) return;
    if (current === i) {
      if (a.paused) a.play();
      else a.pause();
      return;
    }
    setCurrent(i);
    setTime(0);
    a.src = tracks[i].src;
    a.play().catch(() => setPlaying(false));
  };

  const step = (d: number) => {
    if (current === null) return play(0);
    const n = current + d;
    if (n >= 0 && n < tracks.length) play(n);
  };

  const now = current !== null ? tracks[current] : null;

  return (
    <section
      aria-label={title ? `Audio: ${title}` : "Audio recordings"}
      className="not-prose my-8 overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
    >
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => {
          setPlaying(true);
          window.dispatchEvent(new CustomEvent("ramana-audio-play", { detail: id }));
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => (current !== null && current < tracks.length - 1 ? play(current + 1) : setPlaying(false))}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />

      {/* Now playing bar */}
      <div className="flex flex-wrap items-center gap-3 bg-forest-deep px-4 py-3 text-on-dark sm:px-5">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={!current}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10 disabled:opacity-40"
        >
          <SkipBack aria-hidden className="h-5 w-5" />
          <span className="sr-only">Previous track</span>
        </button>
        <button
          type="button"
          onClick={() => (current === null ? play(0) : play(current))}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-forest-deep hover:bg-mist"
        >
          {playing ? <Pause aria-hidden className="h-5 w-5 fill-current" /> : <Play aria-hidden className="ml-0.5 h-5 w-5 fill-current" />}
          <span className="sr-only">{playing ? "Pause" : "Play"}</span>
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={current === tracks.length - 1}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10 disabled:opacity-40"
        >
          <SkipForward aria-hidden className="h-5 w-5" />
          <span className="sr-only">Next track</span>
        </button>
        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="truncate text-[0.98rem] font-semibold">{now ? prettyTitle(now.title) : `${tracks.length} recording${tracks.length > 1 ? "s" : ""}`}</p>
          <p className="text-sm text-on-dark-muted">{now ? `${fmt(time)} / ${fmt(duration)}` : "Choose a track or press play"}</p>
        </div>
      </div>
      {now && (
        <label className="block bg-forest-deep px-4 pb-3 sm:px-5">
          <span className="sr-only">Seek</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={1}
            value={time}
            onChange={(e) => {
              if (audioRef.current) audioRef.current.currentTime = Number(e.target.value);
            }}
            aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
            className="w-full accent-[#ecd497]"
          />
        </label>
      )}

      <ol className="max-h-[28rem] divide-y divide-line overflow-y-auto">
        {tracks.map((t, i) => {
          const active = current === i;
          return (
            <li key={t.src + i} className={`flex items-center gap-2 pr-2 ${active ? "bg-mist" : ""}`}>
              <button
                type="button"
                onClick={() => play(i)}
                aria-current={active ? "true" : undefined}
                className="flex min-h-14 flex-1 items-center gap-3 px-4 text-left hover:bg-paper sm:px-5"
              >
                <span
                  aria-hidden
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${active ? "bg-forest text-white" : "bg-paper text-forest"}`}
                >
                  {active && playing ? <Pause className="h-4 w-4 fill-current" /> : active ? <Play className="ml-0.5 h-4 w-4 fill-current" /> : i + 1}
                </span>
                <span className={`text-[1rem] leading-snug ${active ? "font-semibold text-forest-deep" : "text-ink"}`}>
                  <span className="sr-only">{active && playing ? "Pause " : "Play "}</span>
                  {prettyTitle(t.title)}
                </span>
              </button>
              <a
                href={t.src}
                download
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-paper hover:text-forest"
              >
                <Download aria-hidden className="h-[18px] w-[18px]" />
                <span className="sr-only">Download {prettyTitle(t.title)} (MP3)</span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
