/* What staff can change, and how each part of the website is described in
   plain words. Each "doc" is one file in the website's repository. */

export type Field =
  | { kind: "text"; label: string; help?: string; required?: boolean; pattern?: string; patternHelp?: string }
  | { kind: "textarea"; label: string; help?: string; required?: boolean }
  | { kind: "checkbox"; label: string; help?: string }
  | { kind: "select"; label: string; help?: string; options: { value: string; label: string }[] }
  | { kind: "date"; label: string; help?: string; required?: boolean }
  | { kind: "list"; label: string; help?: string; of: Field; itemLabel?: (v: unknown) => string; addLabel?: string }
  | { kind: "group"; label: string; help?: string; fields: Record<string, Field> };

export type Doc = {
  id: string;
  title: string;
  blurb: string;
  path: string; // file in the website repository
  page: string; // where it shows on the website
  fields: Record<string, Field>;
};

const TIME = { pattern: "^([01]\\d|2[0-3]):[0-5]\\d$", patternHelp: "Use 24-hour time like 06:45 or 17:30" };
const s = (v: unknown, k: string) => String((v as Record<string, unknown>)?.[k] ?? "");

const link: Field = {
  kind: "group",
  label: "Link",
  fields: { label: { kind: "text", label: "Link text", required: true }, href: { kind: "text", label: "Link address", required: true, help: "A page such as /ashram/calendar, or a full web address" } },
};

export const DOCS: Doc[] = [
  {
    id: "notice",
    title: "Notice banner",
    blurb: "A short notice at the top of every page — closures, special days, announcements.",
    path: "src/content/editable/notice.json",
    page: "/",
    fields: {
      show: { kind: "checkbox", label: "Show the notice on the website" },
      tone: { kind: "select", label: "Kind of notice", options: [{ value: "info", label: "Information (green)" }, { value: "important", label: "Important (gold)" }] },
      text: { kind: "textarea", label: "Notice text", help: "One or two short sentences." },
      linkLabel: { kind: "text", label: "Link text (optional)", help: "For example: See the calendar" },
      linkHref: { kind: "text", label: "Link address (optional)", help: "A page such as /ashram/calendar, or a full web address" },
    },
  },
  {
    id: "schedule",
    title: "Daily timings & opening hours",
    blurb: "The Ashram’s daily routine, opening hours of the halls and offices, and the note under them.",
    path: "src/content/editable/schedule.json",
    page: "/ashram/activities",
    fields: {
      daily: {
        kind: "list",
        label: "Daily routine",
        addLabel: "Add a time",
        itemLabel: (v) => `${s(v, "time")} — ${s(v, "title")}`,
        of: {
          kind: "group",
          label: "Time",
          fields: {
            time: { kind: "text", label: "Time", required: true, ...TIME },
            title: { kind: "text", label: "What happens", required: true },
            place: { kind: "text", label: "Where (optional)" },
            guestsOnly: { kind: "checkbox", label: "Only for registered guests (meals)" },
            until: { kind: "text", label: "Until (optional, for closures)", pattern: "^$|^([01]\\d|2[0-3]):[0-5]\\d$", patternHelp: TIME.patternHelp },
          },
        },
      },
      facilities: {
        kind: "list",
        label: "Opening hours",
        addLabel: "Add a place",
        itemLabel: (v) => s(v, "name"),
        of: { kind: "group", label: "Place", fields: { name: { kind: "text", label: "Place or office", required: true }, hours: { kind: "text", label: "Opening hours", required: true } } },
      },
      note: { kind: "textarea", label: "Note under the timings" },
    },
  },
  {
    id: "events",
    title: "Calendar of events",
    blurb: "Festivals, devotees’ days and Punarvasu dates shown in the Ashram calendar.",
    path: "src/content/events/events.json",
    page: "/ashram/calendar",
    fields: {
      events: {
        kind: "list",
        label: "Events",
        addLabel: "Add an event",
        itemLabel: (v) => `${s(v, "date")} — ${s(v, "name")}`,
        of: {
          kind: "group",
          label: "Event",
          fields: {
            date: { kind: "date", label: "Date", required: true },
            name: { kind: "text", label: "Name of the day or festival", required: true },
            kind: { kind: "select", label: "Kind", options: [{ value: "festival", label: "Festival" }, { value: "devotee", label: "Devotee’s day" }, { value: "punarvasu", label: "Punarvasu" }] },
          },
        },
      },
    },
  },
  {
    id: "contact",
    title: "Contact details",
    blurb: "Phone numbers, email addresses, postal address, the President’s name and office hours.",
    path: "src/content/editable/contact.json",
    page: "/ashram/contact",
    fields: {
      email: { kind: "text", label: "Main email (top of every page)", required: true },
      phone: { kind: "text", label: "Main phone (top of every page)", required: true },
      president: { kind: "group", label: "President", fields: { name: { kind: "text", label: "Name", required: true }, title: { kind: "text", label: "Title", required: true } } },
      address: { kind: "list", label: "Postal address", addLabel: "Add a line", of: { kind: "text", label: "Address line", required: true } },
      phones: {
        kind: "list",
        label: "Phone numbers",
        addLabel: "Add a group",
        itemLabel: (v) => s(v, "label"),
        of: {
          kind: "group",
          label: "Phone group",
          fields: { label: { kind: "text", label: "For", required: true }, numbers: { kind: "list", label: "Numbers", addLabel: "Add a number", of: { kind: "text", label: "Number", required: true } } },
        },
      },
      emails: {
        kind: "list",
        label: "Email addresses",
        addLabel: "Add an email",
        itemLabel: (v) => `${s(v, "label")}: ${s(v, "address")}`,
        of: { kind: "group", label: "Email", fields: { label: { kind: "text", label: "For", required: true }, address: { kind: "text", label: "Email address", required: true } } },
      },
      accommodationHours: { kind: "list", label: "Accommodation office hours", addLabel: "Add hours", of: { kind: "text", label: "Hours", required: true } },
    },
  },
  {
    id: "sevaka",
    title: "Ramana Sevaka answers",
    blurb: "The ready answers of the website’s question helper, and its welcome message.",
    path: "src/content/editable/sevaka.json",
    page: "/",
    fields: {
      intro: { kind: "textarea", label: "Welcome message" },
      note: { kind: "textarea", label: "Note at the bottom (says it is not AI)" },
      suggestions: { kind: "list", label: "Suggested questions", addLabel: "Add a question", of: { kind: "text", label: "Question", required: true } },
      notFound: {
        kind: "group",
        label: "When no answer is found",
        fields: { text: { kind: "textarea", label: "Reply" }, links: { kind: "list", label: "Links", addLabel: "Add a link", itemLabel: (v) => s(v, "label"), of: link } },
      },
      answers: {
        kind: "list",
        label: "Answers",
        addLabel: "Add an answer",
        itemLabel: (v) => s(v, "id"),
        of: {
          kind: "group",
          label: "Answer",
          fields: {
            id: { kind: "text", label: "Short name (no spaces)", required: true, pattern: "^[a-z0-9-]+$", patternHelp: "Lower-case letters, numbers and dashes only" },
            keys: { kind: "list", label: "Words that lead to this answer", help: "Short phrases a visitor might type, in lower case.", addLabel: "Add a word", of: { kind: "text", label: "Word or phrase", required: true } },
            text: { kind: "textarea", label: "Answer", help: "Use only facts already on the website. A blank line starts a new paragraph." },
            links: { kind: "list", label: "Links shown with the answer", addLabel: "Add a link", itemLabel: (v) => s(v, "label"), of: link },
            dynamic: {
              kind: "select",
              label: "Live details added to the answer",
              options: [
                { value: "none", label: "None" },
                { value: "now", label: "What is happening now (from the daily timings)" },
                { value: "festival", label: "Coming festivals (from the calendar)" },
              ],
            },
          },
        },
      },
    },
  },
];

export const docById = (id: string) => DOCS.find((d) => d.id === id);
export const docByPath = (path: string) => DOCS.find((d) => d.path === path);

/* ── Checking what was typed ─────────────────────────────────────────────── */

export function validate(fields: Record<string, Field>, value: unknown, where = ""): string[] {
  const v = (value ?? {}) as Record<string, unknown>;
  return Object.entries(fields).flatMap(([k, f]) => check(f, v[k], where ? `${where} › ${f.label}` : f.label));
}

function check(f: Field, v: unknown, where: string): string[] {
  switch (f.kind) {
    case "text":
    case "textarea": {
      const t = typeof v === "string" ? v : "";
      if (f.required && !t.trim()) return [`${where}: please fill this in`];
      if (f.kind === "text" && f.pattern && t && !new RegExp(f.pattern).test(t)) return [`${where}: ${f.patternHelp ?? "not in the right form"}`];
      return [];
    }
    case "date":
      return f.required && !/^\d{4}-\d{2}-\d{2}$/.test(String(v ?? "")) ? [`${where}: please choose a date`] : [];
    case "select":
      return f.options.some((o) => o.value === v) ? [] : [`${where}: please choose an option`];
    case "checkbox":
      return [];
    case "group":
      return validate(f.fields, v, where);
    case "list":
      return (Array.isArray(v) ? v : []).flatMap((item, i) => check(f.of, item, `${where} ${i + 1}`));
  }
}

/** Keep only the fields a doc knows about, in its order, with sensible defaults */
export function normalise(f: Field, v: unknown): unknown {
  switch (f.kind) {
    case "text":
    case "textarea":
      return typeof v === "string" ? v : "";
    case "date":
      return typeof v === "string" ? v : "";
    case "checkbox":
      return v === true;
    case "select":
      return f.options.some((o) => o.value === v) ? v : f.options[0].value;
    case "group":
      return Object.fromEntries(Object.entries(f.fields).map(([k, sub]) => [k, normalise(sub, (v as Record<string, unknown>)?.[k])]));
    case "list":
      return (Array.isArray(v) ? v : []).map((item) => normalise(f.of, item));
  }
}

export const normaliseDoc = (doc: Doc, v: unknown) => normalise({ kind: "group", label: doc.title, fields: doc.fields }, v) as Record<string, unknown>;
