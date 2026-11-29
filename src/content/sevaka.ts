/**
 * RAMANA SEVAKA — the website's question helper (not AI).
 *
 * Sevaka does not use AI. It answers only with information already published
 * on this website: the ready answers below (each taken from, and linking to,
 * a page of the site), live details from the daily schedule and festival list,
 * and otherwise the best-matching pages from the site search.
 *
 * To add or change an answer, use the site editor (/keystatic) or edit
 * src/content/editable/sevaka.json. Keep every fact identical to the page it
 * links to.
 */

export type SevakaLink = { label: string; href: string };

export type SevakaAnswer = {
  id: string;
  /** Words and phrases that point to this answer (lower case) */
  keys: string[];
  text: string;
  links: SevakaLink[];
  /** Filled in live from the schedule or festival list */
  dynamic?: "now" | "festival";
};

import sevakaJson from "@/content/editable/sevaka.json";

/* The answers live in src/content/editable/sevaka.json, which Ashram staff
   can change in the site editor (/keystatic). */
export const sevakaIntro: string = sevakaJson.intro;

export const sevakaNote: string = sevakaJson.note;

export const suggestions: string[] = sevakaJson.suggestions;

export const notFound: { text: string; links: SevakaLink[] } = sevakaJson.notFound;

export const answers: SevakaAnswer[] = sevakaJson.answers.map((a) => ({
  id: a.id,
  keys: a.keys.map((k) => k.toLowerCase()),
  text: a.text ?? "",
  links: a.links,
  ...(a.dynamic === "now" || a.dynamic === "festival" ? { dynamic: a.dynamic } : {}),
}));
