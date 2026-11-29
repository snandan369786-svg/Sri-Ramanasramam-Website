import Link from "next/link";
import { Headphones } from "lucide-react";
import { allRoutes, getPage, tidyTitle, type Page } from "@/lib/content";
import { RadioPlayer } from "@/components/media/RadioPlayer";

const GROUPS: { title: string; strap: string; match: RegExp }[] = [
  { title: "Daily Parayana & Chanting", strap: "The chanting heard each day at the Ashram, to listen to and learn", match: /parayana|aksharamanamalai|akshara-mana-malai-in|chatvar|pancharatnam|ekanma|aarti|danur|nul-tirattu|sannadhi/ },
  { title: "Scriptures & Audiobooks", strap: "Texts Bhagavan loved and recommended, read aloud", match: /ribhu|ashtavakra|vivaka|drk|ramana-gita|puranam|siva-bhakta|archival|uma-sahasram|geeta/ },
  { title: "Hymns & Devotional Songs", strap: "Songs to Arunachala and to Bhagavan", match: /venba|bhakta-vijayam|muruganar|arunmozhi|tiruvaachakam|gomatha|kirtan|padamalai/ },
  { title: "In Bhagavan’s Own Handwriting", strap: "Works copied out by Bhagavan, in four languages", match: /hiranya|tangakkai|swarna|smarana/ },
  { title: "Talks & Commentaries", strap: "Talks on Bhagavan’s works and life", match: /talks|meera|nochur|mumbai/ },
];

function describe(p: Page) {
  const para = p.blocks.find((b) => b.type === "p" && b.text.length > 60);
  return para && para.type === "p" ? para.text : "";
}

function count(p: Page) {
  return p.blocks.reduce((n, b) => n + (b.type === "audio" ? b.tracks.length : 0), 0);
}

export function AudioIndex({ page }: { page: Page }) {
  const audio = allRoutes()
    .filter((r) => r.startsWith("/resources/audio/") && !/chants-hymns-and-songs|talks-and-readings/.test(r))
    .map((r) => getPage(r)!)
    .filter((p) => count(p) > 0 || /handwriting|hastam|hastakshari|tangakkai|hiranya/i.test(p.route));

  const used = new Set<string>();
  const grouped = GROUPS.map((g) => {
    const items = audio.filter((p) => !used.has(p.route) && g.match.test(p.route));
    items.forEach((p) => used.add(p.route));
    return { ...g, items };
  });
  const rest = audio.filter((p) => !used.has(p.route));
  if (rest.length) grouped.push({ title: "More Recordings", strap: "", match: /./, items: rest });

  const intro = page.blocks.find((b) => b.type === "h");

  return (
    <div>
      <p className="font-serif text-[1.35rem] italic leading-relaxed text-muted">
        Chanting, hymns, scriptures and talks — every recording plays right here, and each can be downloaded.
        {intro && intro.type === "h" && <span className="mt-2 block text-base not-italic">{intro.text.replace(/^Please click the links below to listen to audio\.\s*/i, "")}</span>}
      </p>

      <div className="mt-8">
        <RadioPlayer compact />
      </div>

      {grouped
        .filter((g) => g.items.length)
        .map((g) => (
          <section key={g.title} aria-labelledby={`ag-${g.title}`} className="mt-14">
            <h2 id={`ag-${g.title}`} className="caps text-[1.35rem] tracking-[0.1em] text-forest-deep">
              {g.title}
            </h2>
            {g.strap && <p className="mt-1 font-serif text-[1.15rem] italic text-muted">{g.strap}</p>}
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {g.items.map((p) => {
                const n = count(p);
                return (
                  <li key={p.route}>
                    <Link
                      href={p.route}
                      className="group flex h-full gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-forest/40 hover:bg-paper"
                    >
                      <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mist text-forest group-hover:bg-forest group-hover:text-white">
                        <Headphones className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-serif text-[1.25rem] font-semibold leading-tight text-forest-deep">{tidyTitle(p.title)}</span>
                        {n > 0 && (
                          <span className="mt-1 block text-sm font-semibold text-gold-ink">
                            {n} recording{n > 1 ? "s" : ""}
                          </span>
                        )}
                        <span className="mt-1.5 line-clamp-2 block text-[0.95rem] leading-snug text-muted">{describe(p)}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
    </div>
  );
}
