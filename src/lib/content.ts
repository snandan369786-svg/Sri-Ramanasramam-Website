import pagesJson from "@/content/generated/pages.json";
import { allPages, sections, sectionFor, type NavPage } from "@/content/nav";
import { moments as lifeMoments } from "@/content/lifeInPictures";

/* ── Content model ─────────────────────────────────────────────────────────
   Pages were converted from the original site into these blocks by
   scripts/convert (see README). Edit src/content/generated/pages.json to
   change wording, or add hand-written pages in src/content/. */

export type InlineLink = { text: string; href: string };

export type Block =
  | { type: "p"; text: string; links: InlineLink[]; lead?: boolean }
  | { type: "h"; level: 2 | 3; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "dialogue"; lines: { speaker: string; text: string }[] }
  | { type: "list"; items: { text: string; links: InlineLink[] }[]; ordered?: boolean }
  | { type: "figure"; src: string; alt: string; caption?: string; href?: string; full?: string }
  | { type: "streetview"; src: string; caption?: string }
  | { type: "audio"; tracks: { title: string; src: string }[] }
  | { type: "video"; id: string }
  | { type: "video-playlist"; list: string }
  | { type: "table"; rows: { text: string; links: InlineLink[] }[][] }
  | { type: "link"; text: string; href: string }
  | { type: "map" }
  | { type: "radio" }
  | { type: "external-app"; kind: string; src: string };

export type Page = {
  route: string;
  old: string;
  title: string;
  description: string;
  blocks: Block[];
};

const pages = pagesJson as unknown as Record<string, Page>;

export function getPage(route: string): Page | undefined {
  return pages[route];
}

export function allRoutes(): string[] {
  return Object.keys(pages);
}

/** Title for any route: the menu title when there is one, else the page's own */
export function titleFor(route: string): string {
  const nav = allPages.find((p) => p.href === route);
  if (nav) return nav.title;
  const p = pages[route];
  return p ? tidyTitle(p.title) : route;
}

export function navEntry(route: string): NavPage | undefined {
  return allPages.find((p) => p.href === route);
}

export function tidyTitle(t: string) {
  const s = t.replace(/\s+/g, " ").trim();
  // Shout-case titles from the old site → Title Case
  if (s === s.toUpperCase() && /[A-Z]{4}/.test(s)) {
    return s.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase());
  }
  return s;
}

/** Breadcrumb trail for a route */
export function crumbs(route: string): { title: string; href: string }[] {
  const out = [{ title: "Home", href: "/" }];
  const sec = sectionFor(route);
  if (sec) {
    out.push({ title: sec.title, href: sec.href });
    // Deeper resource pages: /resources/audio/x → Audio
    const parts = route.split("/").filter(Boolean);
    if (parts.length > 2) {
      const parent = "/" + parts.slice(0, 2).join("/");
      if (parent !== sec.href) out.push({ title: titleFor(parent), href: parent });
    }
  }
  if (route !== "/" && !(sec && sec.href === route)) out.push({ title: titleFor(route), href: route });
  return out;
}

/** Previous / next page within a section, for reading straight through */
export function neighbours(route: string) {
  const sec = sectionFor(route);
  if (!sec) return {};
  const i = sec.pages.findIndex((p) => p.href === route);
  if (i < 0) return {};
  return { prev: sec.pages[i - 1], next: sec.pages[i + 1] };
}

/** Plain text of a page, for search and reading time */
export function plainText(page: Page): string {
  return page.blocks
    .map((b) => {
      switch (b.type) {
        case "p":
        case "quote":
        case "h":
          return b.text;
        case "dialogue":
          return b.lines.map((l) => l.text).join(" ");
        case "list":
          return b.items.map((i) => i.text).join(" ");
        case "table":
          return b.rows.map((r) => r.map((c) => c.text).join(" ")).join(" ");
        case "figure":
          return b.caption ?? "";
        case "audio":
          return b.tracks.map((t) => t.title).join(" ");
        default:
          return "";
      }
    })
    .join(" ");
}

export function readingMinutes(page: Page) {
  return Math.max(1, Math.round(plainText(page).split(/\s+/).length / 220));
}

export type SearchDoc = { title: string; href: string; section: string; blurb: string; text: string };

/** Search index: every page with its section and a trimmed body */
export function searchIndex(): SearchDoc[] {
  const extra: SearchDoc[] = lifeMoments.length
    ? [
        {
          title: "Life in Pictures",
          href: "/bhagavan/life-in-pictures",
          section: "Bhagavan",
          blurb: "A pictorial timeline of his life, 1879–1950",
          text: lifeMoments.map((m) => `${m.year} ${m.title}. ${m.text}`).join(" "),
        },
      ]
    : [];
  return [...extra, ...Object.values(pages).map((p) => {
    const sec = sectionFor(p.route);
    const nav = navEntry(p.route);
    return {
      title: nav?.title ?? tidyTitle(p.title),
      href: p.route,
      section: sec?.title ?? "",
      blurb: nav?.blurb ?? "",
      text: plainText(p).slice(0, 6000),
    };
  })];
}

export { sections };

/** First photograph on a page (for cards and medallions) */
export function firstImage(route: string): string | undefined {
  const p = pages[route];
  const f = p?.blocks.find((b) => b.type === "figure" && !/\.gif$/i.test(b.src));
  return f && f.type === "figure" ? f.src : undefined;
}
