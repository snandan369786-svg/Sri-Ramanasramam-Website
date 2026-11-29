import Image from "next/image";
import { Download } from "lucide-react";
import type { Block, Page } from "@/lib/content";
import { Blocks, SmartLink, isFile } from "@/components/content/Blocks";

type Fig = Extract<Block, { type: "figure" }>;
type Group = { heading?: string; intro: Block[]; books: Fig[] };

function groups(blocks: Block[]): Group[] {
  const out: Group[] = [{ intro: [], books: [] }];
  for (const b of blocks) {
    if (b.type === "h") {
      const last = out[out.length - 1];
      // consecutive headings (e.g. "Russian Books" + its Russian title) join
      if (last.heading && !last.books.length && !last.intro.length) last.heading += ` · ${b.text}`;
      else out.push({ heading: b.text.replace(/\s*\(click to download\)/i, ""), intro: [], books: [] });
    } else if (b.type === "figure") out[out.length - 1].books.push(b);
    else if (b.type === "p" && b.text.length < 40 && out[out.length - 1].books.length) {
      // stray caption fragment after a cover
      const bk = out[out.length - 1].books;
      bk[bk.length - 1] = { ...bk[bk.length - 1], caption: `${bk[bk.length - 1].caption ?? ""} ${b.text}`.trim() };
    } else out[out.length - 1].intro.push(b);
  }
  return out.filter((g) => g.books.length || g.intro.length);
}

/** Library of free books and journals: covers in a grid, each opens its file */
export function BookGrid({ page }: { page: Page }) {
  return (
    <div>
      {groups(page.blocks).map((g, i) => (
        <section key={i} aria-labelledby={g.heading ? `g-${i}` : undefined} className={i ? "mt-14" : ""}>
          {g.heading && (
            <h2 id={`g-${i}`} className="caps border-b border-line pb-3 text-[1.25rem] tracking-[0.12em] text-forest-deep">
              {g.heading}
            </h2>
          )}
          {g.intro.length > 0 && (
            <div className="mt-5">
              <Blocks blocks={g.intro} />
            </div>
          )}
          {g.books.length > 0 && (
            <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 xl:grid-cols-4">
              {g.books.map((b, j) => {
                const title = (b.caption ?? b.alt ?? "").replace(/\s*[–-]\s*$/, "") || "Book";
                const inner = (
                  <>
                    <span className="relative block aspect-[3/4] overflow-hidden rounded-lg bg-mist shadow-[0_12px_28px_-14px_rgba(18,58,39,0.55)] ring-1 ring-line transition-transform duration-300 group-hover:-translate-y-1">
                      <Image src={b.src} alt="" fill sizes="(min-width:1280px) 180px, 40vw" className="object-cover" />
                    </span>
                    <span className="mt-3 block font-serif text-[1.12rem] font-semibold leading-snug text-forest-deep group-hover:underline">
                      {title}
                    </span>
                    {b.href && isFile(b.href) && (
                      <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-ink">
                        <Download aria-hidden className="h-4 w-4" /> Read / download
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={j}>
                    {b.href ? (
                      <SmartLink href={b.href} className="group block">
                        {inner}
                      </SmartLink>
                    ) : (
                      <div className="group block">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
