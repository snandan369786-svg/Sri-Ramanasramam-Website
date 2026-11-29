import { answers, notFound, type SevakaLink } from "@/content/sevaka";
import { daily, festivals } from "@/content/schedule";
import { norm, search } from "@/lib/search";
import type { SearchDoc } from "@/lib/content";

/* Sevaka's reply logic. No AI: every reply is either a ready answer written
   from this website's pages, a live detail from the site's schedule, or a
   list of matching pages from the site search. */

export type SevakaReply = {
  text: string;
  links: SevakaLink[];
  /** Matching pages from the site search */
  pages: { title: string; href: string; snippet: string; section: string }[];
  found: boolean;
};

const STOP = new Set(
  "a an and are at be can do does for from get have how i in is it me my of on or please the there to want what when where which who will with would you your tell about any".split(" "),
);

function tokens(q: string) {
  return norm(q)
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/** Everyday words that hint at a topic but should never outweigh a specific one */
const GENERIC = new Set("time times now today open next start begin call phone buy group center centre app book watch listen night".split(" "));

function scoreAnswer(keys: string[], q: string, toks: string[]) {
  const padded = ` ${toks.join(" ")} `;
  let score = 0;
  for (const k of keys) {
    if (k.includes(" ")) {
      if (padded.includes(` ${k} `)) score += 3;
    } else if (toks.includes(k)) {
      score += GENERIC.has(k) ? 0.5 : k.length >= 6 ? 2 : 1.5;
    } else if (k.length >= 5 && toks.some((t) => t.length >= 5 && (t.startsWith(k) || k.startsWith(t)))) {
      score += 1; // simple word endings: "festivals", "timing"
    }
  }
  return score;
}

/* ── Live answers ─────────────────────────────────────────────────────── */

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const fmt12 = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "pm" : "am"}`;
};

function nowText() {
  const d = new Date();
  const now = (((d.getUTCHours() * 60 + d.getUTCMinutes() + 330) % 1440) + 1440) % 1440; // IST
  const clock = fmt12(`${Math.floor(now / 60)}:${String(now % 60).padStart(2, "0")}`);
  const open = now >= toMin("05:30") && now < toMin("20:30");
  const current = [...daily].reverse().find((it) => toMin(it.time) <= now);
  const next = daily.find((it) => toMin(it.time) > now) ?? daily[0];
  if (!open) {
    return `It is ${clock} in Tiruvannamalai. The Ashram is closed for the night; it opens at 5:30 am.`;
  }
  return `It is ${clock} in Tiruvannamalai and the Ashram is open.${
    current ? ` The latest item on the schedule: ${current.title} (${fmt12(current.time)}).` : ""
  } Next: ${next.title} at ${fmt12(next.time)}.`;
}

function festivalText() {
  const m = new Date().getMonth() + 1;
  const ahead = (f: (typeof festivals)[number]) => Math.min(...f.months.map((x) => (x - m + 12) % 12));
  const soon = festivals
    .filter((f) => f.months.length)
    .sort((a, b) => ahead(a) - ahead(b))
    .slice(0, 3);
  return `Coming up at the Ashram: ${soon.map((f) => `${f.name} (${f.when})`).join(", ")}. Exact dates follow the Tamil calendar and change each year — the calendar page has this year’s dates.`;
}

/* ── Reply ────────────────────────────────────────────────────────────── */

export function reply(q: string, index: SearchDoc[]): SevakaReply {
  const toks = tokens(q);
  let best: (typeof answers)[number] | null = null;
  let bestScore = 0;
  for (const a of answers) {
    const s = scoreAnswer(a.keys, q, toks);
    if (s > bestScore) {
      best = a;
      bestScore = s;
    }
  }

  // Site search over the question's content words
  const words = toks.filter((t) => !STOP.has(t) && t.length > 2);
  let hits = words.length ? search(index, words.join(" "), 6) : [];
  const exact = hits.length > 0;
  if (!exact && words.length >= 3) {
    // Nothing has every word: try leaving out one word at a time
    const seen = new Map<string, (typeof hits)[number]>();
    words.forEach((_, i) => {
      for (const h of search(index, words.filter((__, j) => j !== i).join(" "), 4)) {
        const prev = seen.get(h.href);
        if (!prev || h.score > prev.score) seen.set(h.href, h);
      }
    });
    hits = [...seen.values()].sort((a, b) => b.score - a.score);
  }

  if (best && bestScore > 0) {
    const text = best.dynamic === "now" ? nowText() : best.dynamic === "festival" ? festivalText() : best.text;
    const links = [...best.links];
    // Satsangh: offer the directory pre-filtered by a place name
    if (best.id === "satsangh") {
      const place = toks.find((t) => !STOP.has(t) && t.length > 3 && !best!.keys.includes(t));
      if (place) links.unshift({ label: `Centres matching “${place}”`, href: `/satsangh/centres?q=${encodeURIComponent(place)}` });
    }
    // Ready answers already link to the right pages
    return { text, links, pages: [], found: true };
  }

  if (hits.length) {
    return {
      text: exact
        ? "Here is what I found on this website:"
        : "I couldn’t find an exact answer on this website. These pages mention some of your words:",
      links: [],
      pages: hits.slice(0, 3).map((h) => ({ title: h.title, href: h.href, snippet: h.snippet, section: h.section })),
      found: true,
    };
  }

  return { text: notFound.text, links: notFound.links, pages: [], found: false };
}
