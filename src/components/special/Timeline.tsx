import Image from "next/image";
import type { Block, Page } from "@/lib/content";
import { Blocks } from "@/components/content/Blocks";
import { VideoPlaylist } from "@/components/media/VideoPlaylist";

type Entry = { heading: string; blocks: Block[] };

function group(blocks: Block[]) {
  const intro: Block[] = [];
  const entries: Entry[] = [];
  for (const b of blocks) {
    if (b.type === "h" && b.level === 2) {
      entries.push({ heading: b.text, blocks: [] });
    } else if (entries.length) {
      entries[entries.length - 1].blocks.push(b);
    } else intro.push(b);
  }
  return { intro, entries };
}

const isYear = (s: string) => /^\d{4}/.test(s.trim());

/** Bhagavan's life, year by year, on a vertical line */
export function Timeline({ page }: { page: Page }) {
  const { entries } = group(page.blocks.filter((b) => !(b.type === "h" && /^Timeline of/i.test(b.text))));
  // Intro (birthplace) images become the opening entry
  const firstYear = entries.findIndex((e) => isYear(e.heading));
  const opening = page.blocks.slice(
    page.blocks.findIndex((b) => b.type === "figure"),
    page.blocks.findIndex((b) => b.type === "h" && isYear(b.text)),
  );

  return (
    <div>
      <p className="font-serif text-[1.35rem] italic leading-relaxed text-muted">
        From his birth at Tiruchuzhi in 1879 to his Mahanirvana at Arunachala in 1950 — the places, people and moments of
        Bhagavan’s life.
      </p>

      {opening.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {opening
            .filter((b): b is Extract<Block, { type: "figure" }> => b.type === "figure")
            .map((f) => (
              <figure key={f.src} className="overflow-hidden rounded-2xl bg-mist">
                <Image src={f.src} alt={f.alt || f.caption || ""} width={600} height={420} className="aspect-[4/3] h-auto w-full object-cover" />
                {f.caption && <figcaption className="p-3 text-sm text-muted">{f.caption}</figcaption>}
              </figure>
            ))}
        </div>
      )}

      <ol className="relative mt-14 border-l-2 border-gold/40 pl-8 sm:pl-12">
        {entries.slice(firstYear < 0 ? 0 : firstYear).map((e, i) => {
          const year = isYear(e.heading);
          const video = /archival film/i.test(e.heading);
          return (
            <li key={i} className="relative pb-12 last:pb-0">
              <span
                aria-hidden
                className={`absolute top-1.5 flex items-center justify-center rounded-full border-2 border-white ${
                  year ? "-left-[2.6rem] h-6 w-6 bg-forest shadow sm:-left-[3.6rem]" : "-left-[2.3rem] h-4 w-4 bg-gold sm:-left-[3.3rem]"
                }`}
              />
              <h2
                className={
                  year
                    ? "caps text-[2rem] tracking-[0.08em] text-forest-deep sm:text-[2.4rem]"
                    : "font-serif text-[1.5rem] font-semibold text-forest-deep"
                }
              >
                {e.heading.replace("Sibilings", "Siblings")}
              </h2>
              <div className="mt-3">
                {video ? (
                  <VideoPlaylist videoId="laWDhxhwh7w" title="The Archival Film – Sri Ramanasramam" />
                ) : (
                  <Blocks blocks={e.blocks.filter((b) => !(b.type === "figure" && /\.gif$/i.test(b.src)))} />
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
