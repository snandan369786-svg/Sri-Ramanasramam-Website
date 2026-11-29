import type { SearchDoc } from "@/lib/content";

/* Site search, shared by the search dialog and Sevaka.
   Runs entirely in the browser over /search-index.json. */

let cache: SearchDoc[] | null = null;
let pending: Promise<SearchDoc[]> | null = null;

/** Load the search index once per visit */
export function loadIndex(): Promise<SearchDoc[]> {
  if (cache) return Promise.resolve(cache);
  pending ??= fetch("/search-index.json")
    .then((r) => r.json())
    .then((j: SearchDoc[]) => (cache = j))
    .catch(() => (cache = []));
  return pending;
}

export function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export type Hit = SearchDoc & { score: number; snippet: string };

/** Pages containing every term, best matches first */
export function search(docs: SearchDoc[], q: string, limit = 20): Hit[] {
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
    const i = text.indexOf(terms[0]);
    const snippet =
      i >= 0 ? (i > 60 ? "…" : "") + d.text.slice(Math.max(0, i - 60), i + 120).trim() + "…" : d.blurb;
    hits.push({ ...d, score, snippet });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
