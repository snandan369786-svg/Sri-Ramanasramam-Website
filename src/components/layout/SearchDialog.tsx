"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Search, X } from "lucide-react";
import type { SearchDoc } from "@/lib/content";

let cache: SearchDoc[] | null = null;

function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

type Hit = SearchDoc & { score: number; snippet: string };

function search(docs: SearchDoc[], q: string): Hit[] {
  const terms = norm(q).split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  const hits: Hit[] = [];
  for (const d of docs) {
    const title = norm(d.title);
    const blurb = norm(d.blurb);
    const text = norm(d.text);
    let score = 0;
    let all = true;
    for (const t of terms) {
      const inTitle = title.includes(t);
      const inBlurb = blurb.includes(t);
      const count = text.split(t).length - 1;
      if (!inTitle && !inBlurb && !count) {
        all = false;
        break;
      }
      score += (inTitle ? 12 : 0) + (title.startsWith(t) ? 6 : 0) + (inBlurb ? 4 : 0) + Math.min(count, 8);
    }
    if (!all) continue;
    // snippet around the first term in the body
    const i = text.indexOf(terms[0]);
    const snippet =
      i >= 0 ? (i > 60 ? "…" : "") + d.text.slice(Math.max(0, i - 60), i + 120).trim() + "…" : d.blurb;
    hits.push({ ...d, score, snippet });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 20);
}

function Highlight({ text, q }: { text: string; q: string }) {
  const terms = norm(q).split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return <>{text}</>;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return (
    <>
      {text.split(re).map((part, i) =>
        re.test(part) && i % 2 === 1 ? (
          <mark key={i} className="rounded bg-gold-pale px-0.5 text-ink">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

const suggestions = ["Who am I", "Death experience", "Giri Pradakshina", "Accommodation", "Daily schedule", "Aksharamanamalai"];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [docs, setDocs] = useState<SearchDoc[] | null>(cache);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 0);
      if (!cache) {
        fetch("/search-index.json")
          .then((r) => r.json())
          .then((j: SearchDoc[]) => {
            cache = j;
            setDocs(j);
          })
          .catch(() => setDocs([]));
      }
    } else if (!open && d.open) d.close();
  }, [open]);

  const hits = useMemo(() => (docs ? search(docs, q) : []), [docs, q]);
  useEffect(() => setActive(0), [q]);

  const go = (href: string) => {
    ref.current?.close();
    router.push(href);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="search-title"
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="mx-auto mt-[8vh] w-[calc(100%-1.5rem)] max-w-2xl rounded-2xl bg-transparent p-0"
    >
      <div className="dialog-panel overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-line">
        <h2 id="search-title" className="sr-only">
          Search the website
        </h2>
        <div className="flex items-center gap-3 border-b border-line px-4 sm:px-5">
          <Search aria-hidden className="h-5 w-5 shrink-0 text-forest" />
          <input
            ref={inputRef}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, hits.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && hits[active]) {
                e.preventDefault();
                go(hits[active].href);
              }
            }}
            placeholder="Search teachings, places, audio, visiting…"
            aria-label="Search the website"
            aria-controls="search-results"
            aria-activedescendant={hits[active] ? `hit-${active}` : undefined}
            autoComplete="off"
            className="h-16 min-w-0 flex-1 bg-transparent text-[1.1rem] text-ink outline-none placeholder:text-muted/80"
          />
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted hover:bg-mist"
          >
            <X aria-hidden className="h-4 w-4" /> Close
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {!q.trim() ? (
            <div className="p-5 sm:p-6">
              <p className="eyebrow text-gold-ink">Try</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => setQ(s)}
                      className="min-h-10 rounded-full bg-paper px-4 text-[0.95rem] text-forest-deep ring-1 ring-line hover:bg-mist"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <p className="sr-only" aria-live="polite">
                {docs ? `${hits.length} result${hits.length === 1 ? "" : "s"}` : "Loading"}
              </p>
              {docs && hits.length === 0 && (
                <p className="p-6 text-muted">
                  Nothing found for “{q}”. Try a different word, or browse the menu.
                </p>
              )}
              <ul id="search-results" role="listbox" aria-label="Results" className="divide-y divide-line">
                {hits.map((h, i) => (
                  <li key={h.href} id={`hit-${i}`} role="option" aria-selected={i === active}>
                    <Link
                      href={h.href}
                      onClick={(e) => {
                        e.preventDefault();
                        go(h.href);
                      }}
                      onMouseEnter={() => setActive(i)}
                      className={`block px-5 py-4 ${i === active ? "bg-mist" : ""}`}
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-forest-deep">
                          <Highlight text={h.title} q={q} />
                        </span>
                        {h.section && <span className="eyebrow shrink-0 text-[0.68rem] text-gold-ink">{h.section}</span>}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-[0.95rem] leading-relaxed text-muted">
                        <Highlight text={h.snippet} q={q} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <p className="hidden items-center gap-4 border-t border-line bg-paper px-5 py-2.5 text-xs text-muted sm:flex">
          <span><kbd className="font-sans">↑</kbd> <kbd className="font-sans">↓</kbd> to choose</span>
          <span className="inline-flex items-center gap-1"><CornerDownLeft aria-hidden className="h-3 w-3" /> to open</span>
          <span>Esc to close</span>
        </p>
      </div>
    </dialog>
  );
}
