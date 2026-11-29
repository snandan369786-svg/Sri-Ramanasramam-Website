"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { CalendarDays, Clock, Home, Images, Radio, Search, X } from "lucide-react";
import { sections } from "@/content/nav";
import { site } from "@/content/site";

const quick = [
  { label: "His life in pictures", href: "/bhagavan/life-in-pictures", icon: Images },
  { label: "Plan your visit", href: "/ashram/visiting", icon: Home },
  { label: "Today’s schedule", href: "/ashram/activities", icon: Clock },
  { label: "Festival calendar", href: "/ashram/calendar", icon: CalendarDays },
  { label: "Listen to the radio", href: "/resources/radio", icon: Radio },
];

/** Full-screen menu listing every page of the site, grouped by section */
export function FullMenu({ open, onClose, onSearch }: { open: boolean; onClose: () => void; onSearch: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label="Site menu"
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-white p-0 text-ink backdrop:bg-transparent"
    >
      <div className="dialog-panel min-h-full">
        <div className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
          <div className="container-page flex h-[76px] items-center justify-between gap-3">
            <Link href="/" onClick={onClose} className="flex items-center gap-3 text-forest-deep">
              <span className="relative block h-[46px] w-[46px] overflow-hidden rounded-full ring-2 ring-gold/70 ring-offset-2">
                <Image src="/media/portraits/ramana-mark.png" alt="" fill sizes="46px" className="object-cover" />
              </span>
              <span className="caps text-[19px] font-semibold tracking-[0.08em]">Sri Ramanasramam</span>
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onSearch}
                className="inline-flex h-12 items-center gap-2 rounded-full px-4 font-semibold text-forest-deep hover:bg-mist"
              >
                <Search aria-hidden className="h-5 w-5" />
                <span className="hidden sm:inline">Search</span>
                <span className="sr-only sm:hidden">Search the site</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="inline-flex h-12 items-center gap-2 rounded-full bg-forest px-5 font-semibold text-white hover:bg-forest-deep"
              >
                <X aria-hidden className="h-5 w-5" />
                Close
              </button>
            </div>
          </div>
        </div>

        <nav aria-label="All pages" className="container-page py-10 sm:py-14">
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((s, i) => (
              <li key={s.key} className="fade-up" style={{ "--delay": `${i * 40}ms` } as React.CSSProperties}>
                <Link href={s.href} onClick={onClose} className="group block">
                  <span className="caps block text-[1.55rem] tracking-[0.1em] text-forest-deep group-hover:text-forest">{s.title}</span>
                  <span className="mt-1 block font-serif text-[1.08rem] italic text-muted">{s.strap}</span>
                </Link>
                <span aria-hidden className="mt-4 block h-px w-12 bg-gold" />
                <ul className="mt-4 space-y-0.5">
                  {s.pages.map((p) => (
                    <li key={p.href}>
                      <Link
                        href={p.href}
                        onClick={onClose}
                        className="-mx-3 flex min-h-11 items-center rounded-lg px-3 text-[1.04rem] text-ink hover:bg-mist hover:text-forest-deep"
                      >
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-4 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {quick.map((q) => (
              <Link
                key={q.href}
                href={q.href}
                onClick={onClose}
                className="flex min-h-16 items-center gap-3 rounded-2xl bg-paper px-5 font-semibold text-forest-deep ring-1 ring-line hover:bg-mist"
              >
                <q.icon aria-hidden className="h-5 w-5 text-gold-ink" />
                {q.label}
              </Link>
            ))}
          </div>
          <p className="caps mt-12 text-center text-[0.8rem] tracking-[0.22em] text-gold-ink">{site.mantra}</p>
        </nav>
      </div>
    </dialog>
  );
}
