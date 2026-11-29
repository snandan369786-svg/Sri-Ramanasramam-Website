"use client";

import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/layout/LogoMark";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { closingQuote, eras, moments, type Moment } from "@/content/lifeInPictures";
import { EraNav } from "./EraNav";

const eraOf = (key: string) => eras.find((e) => e.key === key)!;

/** Adds `is-visible` to [data-reveal] elements as they scroll into view */
function useReveal(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const els = root.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!els?.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [root]);
}

function Frame({ m, priority, inline = false }: { m: Moment; priority?: boolean; inline?: boolean }) {
  return (
    <Image
      src={m.image}
      alt={inline ? m.alt : ""}
      fill
      priority={priority}
      sizes={inline ? "92vw" : "(min-width: 1024px) 440px, 1px"}
      className={m.contain ? "object-contain" : "object-cover"}
    />
  );
}

/**
 * Bhagavan's life as a story told while scrolling.
 * Large screens: one framed photograph stays in view and changes to match the
 * moment being read, while a gold line fills down the timeline.
 * Small screens: each photograph appears with its moment.
 */
export function LifeInPictures() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  useReveal(rootRef);

  // The moment in the middle of the screen
  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-moment]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.moment))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Gold line that fills as the reader moves down through the years
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const list = listRef.current;
      const fill = fillRef.current;
      if (!list || !fill) return;
      const r = list.getBoundingClientRect();
      const progress = (window.innerHeight * 0.5 - r.top) / r.height;
      fill.style.transform = `scaleY(${Math.min(1, Math.max(0, progress))})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const cur = moments[active];
  let lastEra = "";

  return (
    <div ref={rootRef} className="container-page pb-6">
      <p data-reveal className="mx-auto mt-4 max-w-3xl text-center font-serif text-[1.4rem] italic leading-relaxed text-muted sm:text-[1.55rem]">
        From a house beside a temple in Tiruchuzhi to the foot of the holy Hill — seventy years, in photographs. Scroll
        to walk through his life.
      </p>

      <EraNav eras={eras} activeEra={cur.era} />

      <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Large screens: the photograph that follows the story */}
        <div className="hidden lg:col-span-5 lg:block">
          <figure className="sticky top-[168px] xl:top-[208px]">
            <div className="rounded-[1.75rem] bg-gradient-to-br from-gold-light via-gold to-gold-ink p-[3px] shadow-[0_40px_70px_-40px_rgba(18,58,39,0.75)]">
              <div className="relative aspect-[4/5] max-h-[calc(100vh-17rem)] w-full overflow-hidden rounded-[1.6rem] bg-forest-deep">
                {moments.map((m, i) => (
                  <div
                    key={m.image}
                    aria-hidden
                    className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-out motion-reduce:transition-none ${
                      i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                    }`}
                  >
                    {Math.abs(i - active) <= 2 || i === 0 ? <Frame m={m} priority={i === 0} /> : null}
                  </div>
                ))}
                {/* Year stamp */}
                <span className="caps absolute left-4 top-4 rounded-full bg-forest-deep/80 px-4 py-1.5 text-[0.95rem] tracking-[0.12em] text-gold-light backdrop-blur">
                  {cur.year}
                </span>
              </div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-4 text-[0.95rem]" aria-live="polite">
              <span className="flex items-center gap-3 font-serif italic text-muted">
                <span aria-hidden className="h-px w-6 bg-gold" />
                {cur.caption}
              </span>
              <span className="shrink-0 text-sm text-muted">
                {active + 1} of {moments.length}
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <ol ref={listRef} className="relative pl-10 sm:pl-14">
            {/* track and progress fill */}
            <span aria-hidden className="absolute bottom-0 left-0 top-3 w-px bg-gold/25" />
            <span ref={fillRef} aria-hidden className="absolute bottom-0 left-0 top-3 w-px origin-top bg-gold" style={{ transform: "scaleY(0)" }} />

            {moments.map((m, i) => {
              const era = m.era !== lastEra ? eraOf(m.era) : null;
              lastEra = m.era;
              const reached = i <= active;
              const isActive = i === active;
              return (
                <li key={`${m.year}-${m.title}`} className="relative">
                  {era && (
                    <div id={`era-${era.key}`} data-reveal className="flex h-40 scroll-mt-48 flex-col justify-center xl:scroll-mt-60">
                      <span aria-hidden className="absolute -left-10 top-[4.4rem] -ml-[9px] flex h-[19px] w-[19px] items-center justify-center rounded-full border border-gold bg-white sm:-left-14">
                        <span className="h-[7px] w-[7px] rotate-45 bg-gold" />
                      </span>
                      <p className="eyebrow text-gold-ink">{era.years}</p>
                      <h2 className="caps mt-2 text-[2rem] tracking-[0.12em] text-forest-deep sm:text-[2.5rem]">{era.title}</h2>
                    </div>
                  )}
                  {/* Every moment has the same structure and, on wide screens, the same height */}
                  <article data-moment={i} aria-labelledby={`m-${i}`} className="moment relative pb-16 lg:pb-0">
                    <span
                      aria-hidden
                      className={`absolute -left-10 top-[2.95rem] -ml-[6px] h-[13px] w-[13px] rotate-45 border transition-all duration-500 sm:-left-14 sm:top-[3.3rem] ${
                        reached ? "border-gold bg-gold" : "border-gold/60 bg-white"
                      } ${isActive ? "scale-125 shadow-[0_0_0_6px_rgba(184,145,63,0.18)]" : ""}`}
                    />
                    <div data-reveal className="flex h-full flex-col">
                      <p className="flex flex-col">
                        <span className="eyebrow mb-2 block h-6 leading-6 text-muted">{m.date ?? " "}</span>
                        <span
                          className={`whitespace-nowrap font-caps text-[2.4rem] font-medium leading-none tracking-[0.02em] transition-colors duration-500 sm:text-[3rem] ${
                            isActive ? "text-gold-ink" : "text-gold/60"
                          }`}
                        >
                          {m.year}
                        </span>
                      </p>
                      <h3
                        id={`m-${i}`}
                        className="mt-4 flex min-h-[2.3em] items-start font-serif text-[1.75rem] font-semibold leading-[1.15] text-forest-deep sm:text-[1.95rem]"
                      >
                        {m.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-[1.08rem] leading-[1.85] text-ink/85">{m.text}</p>

                      {/* Small screens: the photograph with its moment */}
                      <figure className="mt-7 lg:hidden">
                        <div className="rounded-[1.4rem] bg-gradient-to-br from-gold-light via-gold to-gold-ink p-[3px]">
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-forest-deep">
                            <Frame m={m} inline priority={i === 0} />
                          </div>
                        </div>
                        <figcaption className="mt-2.5 font-serif text-[1rem] italic text-muted">{m.caption}</figcaption>
                      </figure>

                      {/* Large screens: the photo beside the text is decorative, so describe it here for screen readers */}
                      <p className="hidden lg:block lg:sr-only">Photograph: {m.alt}</p>

                      {/* Link row is always present so every moment ends at the same point */}
                      <div className="mt-4 min-h-11">
                        {m.link && (
                          <Link
                            href={m.link.href}
                            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
                          >
                            {m.link.label} <ArrowRight aria-hidden className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <figure data-reveal className="mx-auto mt-24 max-w-3xl rounded-[2rem] bg-forest-deep px-8 py-14 text-center text-on-dark sm:px-14">
        <LogoMark className="mx-auto h-32" ring="ring-2 ring-gold/70 ring-offset-4 ring-offset-forest-deep" sizes="104px" />
        <blockquote className="mt-8 font-serif text-[1.8rem] italic leading-snug text-white sm:text-[2.2rem]">“{closingQuote.text}”</blockquote>
        <figcaption className="caps mt-5 text-[0.9rem] tracking-[0.22em] text-gold-light">— {closingQuote.cite}</figcaption>
      </figure>

      <p className="mt-10 text-center">
        <Link href="/bhagavan/timeline" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-forest/30 px-6 font-semibold text-forest-deep hover:border-forest hover:bg-mist">
          See the detailed year-by-year timeline <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </p>
    </div>
  );
}
