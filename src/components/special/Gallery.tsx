"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Block, Page } from "@/lib/content";
import { Blocks } from "@/components/content/Blocks";

type Fig = Extract<Block, { type: "figure" }> & { full?: string };

/** Photo grid with a full-screen viewer (← → to move, Esc to close) */
export function Gallery({ page }: { page: Page }) {
  const figs = page.blocks.filter((b): b is Fig => b.type === "figure");
  const albums = figs.filter((f) => f.href && f.href.startsWith("/"));
  const ofBhagavan = page.route.endsWith("sri-ramana-maharshi");
  const photos = figs
    .filter((f) => !(f.href && f.href.startsWith("/")))
    .map((f, i) => {
      let alt = (f.alt || "").replace(/\.$/, "");
      if (ofBhagavan) {
        if (!alt) alt = `Photograph of Sri Ramana Maharshi (${i + 1})`;
        else if (!/^(bhagavan|sri ramana)/i.test(alt)) alt = `Sri Ramana Maharshi ${alt[0].toLowerCase()}${alt.slice(1)}`;
      }
      return { ...f, alt };
    });
  const others = page.blocks.filter((b) => b.type !== "figure" && !(b.type === "h" && albums.some((a) => a.caption === b.text)));
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft") setIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, photos.length]);

  const cur = index !== null ? photos[index] : null;

  return (
    <div>
      <Blocks blocks={others.filter((b) => b.type !== "h" || !/photo galleries$/i.test(b.text))} />

      {albums.length > 0 && (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((a) => (
            <li key={a.href}>
              <Link href={a.href!} className="group block overflow-hidden rounded-2xl border border-line bg-white hover:border-forest/40">
                <span className="relative block aspect-[4/3] overflow-hidden bg-mist">
                  <Image src={a.src} alt="" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className="block p-4 font-serif text-[1.25rem] font-semibold leading-snug text-forest-deep">
                  {a.caption?.replace(/^Click Here to /i, "") || "Album"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {photos.length > 0 && (
        <>
          <p className="mt-8 text-muted">
            {photos.length} photographs. Select any photograph to view it full size.
          </p>
          <ul className="mt-5 columns-2 gap-3 sm:columns-3 lg:columns-4">
            {photos.map((p, i) => (
              <li key={p.src + i} className="mb-3 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group block w-full overflow-hidden rounded-xl bg-mist"
                >
                  <Image
                    src={p.src}
                    alt={p.alt || `Photograph ${i + 1}`}
                    width={400}
                    height={300}
                    sizes="(min-width:1024px) 22vw, 45vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="sr-only">View full size</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <dialog
        ref={dialogRef}
        aria-label="Photograph viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
      >
        {cur && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3 p-3 sm:p-4">
              <p className="text-sm text-white/80" aria-live="polite">
                {index! + 1} of {photos.length}
                {cur.alt && <span className="ml-3 text-white">{cur.alt}</span>}
              </p>
              <button
                type="button"
                autoFocus
                onClick={() => setIndex(null)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 font-semibold text-black"
              >
                <X aria-hidden className="h-5 w-5" /> Close
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image src={cur.full ?? cur.src} alt={cur.alt || `Photograph ${index! + 1}`} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="flex justify-center gap-3 p-4">
              <button
                type="button"
                onClick={() => setIndex((index! - 1 + photos.length) % photos.length)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white/15 px-5 font-semibold hover:bg-white/25"
              >
                <ChevronLeft aria-hidden className="h-5 w-5" /> Previous
              </button>
              <button
                type="button"
                onClick={() => setIndex((index! + 1) % photos.length)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white/15 px-5 font-semibold hover:bg-white/25"
              >
                Next <ChevronRight aria-hidden className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
