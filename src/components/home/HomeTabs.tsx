"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { featuredVideo, mantraAudio } from "@/content/site";
import { festivals } from "@/content/schedule";
import { PlayVideoButton } from "@/components/video/VideoProvider";
import { RadioPlayer } from "@/components/media/RadioPlayer";
import { AudioPlaylist } from "@/components/media/AudioPlaylist";

const TABS = ["Watch", "Festivals", "Listen"] as const;

function upcoming() {
  const m = new Date().getMonth() + 1;
  const list = festivals.filter((f) => f.months.length);
  const score = (f: (typeof list)[number]) => Math.min(...f.months.map((x) => (x - m + 12) % 12));
  return [...list].sort((a, b) => score(a) - score(b)).slice(0, 4);
}

/** Tabbed panel: featured video · upcoming festivals · listen (radio + chant) */
export function HomeTabs() {
  const [tab, setTab] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % TABS.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = TABS.length - 1;
    else return;
    e.preventDefault();
    setTab(n);
    refs.current[n]?.focus();
  };

  return (
    <section aria-label="Watch, festivals and listen" className="container-page mt-24">
      <div role="tablist" aria-label="Choose" className="flex justify-center gap-2 border-b border-line">
        {TABS.map((t, i) => (
          <button
            key={t}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${t}`}
            aria-selected={tab === i}
            aria-controls={`panel-${t}`}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => setTab(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`caps relative -mb-px min-h-14 px-5 text-[1rem] tracking-[0.16em] sm:px-8 sm:text-[1.1rem] ${
              tab === i ? "text-forest-deep" : "text-muted hover:text-forest-deep"
            }`}
          >
            {t}
            <span aria-hidden className={`absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-gold transition-transform ${tab === i ? "scale-x-100" : "scale-x-0"}`} />
          </button>
        ))}
      </div>

      <div className="mt-10">
        <div role="tabpanel" id="panel-Watch" aria-labelledby="tab-Watch" hidden={tab !== 0}>
          <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <PlayVideoButton className="group relative block aspect-video w-full overflow-hidden rounded-3xl bg-forest-deep text-left">
              <Image src="/media/portraits/ramana-closeup.jpg" alt="" fill sizes="(min-width:1024px) 60vw, 92vw" className="object-cover object-[50%_30%] opacity-90 transition-transform duration-700 group-hover:scale-[1.03]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span aria-hidden className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-forest-deep shadow-2xl transition-transform group-hover:scale-110">
                <Play className="ml-1 h-10 w-10 fill-current" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-6">
                <span className="caps block text-[0.8rem] tracking-[0.22em] text-gold-light">Play video</span>
                <span className="display mt-1 block text-[2rem] text-white">{featuredVideo.title}</span>
              </span>
            </PlayVideoButton>
            <div>
              <h2 className="caps text-[1.8rem] text-forest-deep">{featuredVideo.title}</h2>
              <p className="mt-3 text-[1.08rem] leading-relaxed text-muted">
                {featuredVideo.description} Opens in its own window, with captions on.
              </p>
              <Link href="/resources/videos" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white hover:bg-forest-deep">
                All videos <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-sm text-muted">Talks at the Ashram, devotee interviews, evening parayana, events and more.</p>
            </div>
          </div>
        </div>

        <div role="tabpanel" id="panel-Festivals" aria-labelledby="tab-Festivals" hidden={tab !== 1}>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {upcoming().map((f, i) => (
              <li key={f.name} className={`rounded-3xl border p-6 ${i === 0 ? "border-gold bg-ivory" : "border-line bg-white"}`}>
                <p className="eyebrow text-gold-ink">{f.when}</p>
                <h3 className="mt-2 font-serif text-[1.45rem] font-semibold leading-tight text-forest-deep">{f.name}</h3>
                <p className="mt-2 line-clamp-4 text-[0.98rem] leading-relaxed text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Link href="/ashram/calendar" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white hover:bg-forest-deep">
              Full calendar <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </p>
        </div>

        <div role="tabpanel" id="panel-Listen" aria-labelledby="tab-Listen" hidden={tab !== 2}>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="caps text-[1.4rem] text-forest-deep">Live radio</h2>
              <p className="mt-2 text-muted">Voice of Arunachala broadcasts chanting, songs and readings from the Ashram, all day.</p>
              <div className="mt-5">
                <RadioPlayer compact />
              </div>
              <Link href="/resources/audio" className="mt-6 inline-flex min-h-12 items-center gap-2 font-semibold text-forest hover:underline">
                Browse the audio library <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
            <div>
              <h2 className="caps text-[1.4rem] text-forest-deep">{mantraAudio.title}</h2>
              <p className="mt-2 text-muted">“Om Namo Bhagavate Sri Ramanaya”</p>
              <AudioPlaylist tracks={[{ title: mantraAudio.title, src: mantraAudio.src }]} title={mantraAudio.title} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
