import pagesJson from "@/content/generated/pages.ta.json";
import type { Block } from "@/lib/content";

/* ── Tamil section (/ta) ───────────────────────────────────────────────────
   The Tamil text is the Ashram's own, from the Tamil pages of the original
   site (scripts/content/tamil.py). Nothing here is machine-translated. */

export type TamilPage = { route: string; en: string; old: string; title: string; description: string; blocks: Block[] };

const pages = pagesJson as unknown as Record<string, TamilPage>;

export function getTamilPage(route: string): TamilPage | undefined {
  return pages[route];
}

export function tamilRoutes(): string[] {
  return Object.keys(pages);
}

/** The Tamil menu, in the order of the English one */
export const TA_NAV: { href: string; title: string; blurb: string }[] = [
  { href: "/ta/bhagavan", title: "பகவான்", blurb: "பகவான் ஸ்ரீ ரமண மகரிஷியின் வாழ்க்கை" },
  { href: "/ta/bhagavan/early-life", title: "பால பருவம்", blurb: "திருச்சுழியில் பிறப்பும் மதுரையில் மரண அனுபவமும்" },
  { href: "/ta/bhagavan/at-arunachala", title: "அண்ணாமலை வாசம்", blurb: "குகைகளில் தவமும் அன்னை அழகம்மாளும்" },
  { href: "/ta/arunachala", title: "அருணாசலம்", blurb: "நினைக்க முக்தி அளிக்கும் திருத்தலம்" },
  { href: "/ta/teachings", title: "உபதேசங்கள்", blurb: "நான் யார்? — பகவானின் உபதேசங்கள்" },
  { href: "/ta/ashram", title: "ரமணாஸ்ரமம்", blurb: "ஆஸ்ரமத்தின் இடங்களும் தினசரி வழக்கமும்" },
  { href: "/ta/satsangh/centres", title: "ரமண மையங்கள்", blurb: "இந்தியாவிலும் உலகெங்கிலும் உள்ள மையங்கள்" },
  { href: "/ta/ashram/calendar", title: "நாட்காட்டி", blurb: "ஆஸ்ரம விழாக்களும் நிகழ்வுகளும்" },
];

/** Tamil version of an English route, if there is one */
export function tamilFor(enRoute: string): string | undefined {
  return Object.values(pages).find((p) => p.en === enRoute)?.route;
}

/** English version of a Tamil route */
export function englishFor(taRoute: string): string {
  return pages[taRoute]?.en ?? "/";
}

export const TA = {
  home: "முகப்பு",
  site: "ஸ்ரீ ரமணாஸ்ரமம்",
  place: "திருவண்ணாமலை",
  readEnglish: "Read in English",
  menu: "தமிழ்ப் பக்கங்கள்",
  englishOnly:
    "இந்தத் தளத்தின் மற்ற பக்கங்கள் ஆங்கிலத்தில் உள்ளன. மேலும் தமிழ்ப் பக்கங்கள் ஆஸ்ரமத்தால் சேர்க்கப்படும்.",
  read: "படிக்க",
};
