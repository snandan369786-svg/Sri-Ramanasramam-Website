import { config, fields, singleton } from "@keystatic/core";

/*
 * The site editor for Ashram staff, at /keystatic.
 *
 * Staff change timings, notices, the calendar, contact details and Ramana
 * Sevaka's answers in simple forms; no code is touched. Each form saves to a
 * small file in src/content/editable/ (and src/content/events/).
 *
 * Storage:
 *  - On a computer running the site (npm run dev), changes save straight to
 *    the files ("local" mode).
 *  - Online, set KEYSTATIC_GITHUB_REPO (e.g. "owner/repo") and the Keystatic
 *    GitHub app variables; each save then becomes a GitHub commit and the
 *    site rebuilds itself. See README → "Site editor".
 */

const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` | undefined;

const line = (label: string, description?: string) => fields.text({ label, description, validation: { isRequired: true } });
const optional = (label: string, description?: string) => fields.text({ label, description });

export default config({
  storage: repo ? { kind: "github", repo } : { kind: "local" },
  ui: {
    brand: { name: "Sri Ramanasramam — site editor" },
    navigation: {
      "On every page": ["notice"],
      "Visiting the Ashram": ["schedule", "events", "contact"],
      "Ramana Sevaka": ["sevaka"],
    },
  },
  singletons: {
    notice: singleton({
      label: "Notice banner",
      path: "src/content/editable/notice",
      format: { data: "json" },
      schema: {
        show: fields.checkbox({ label: "Show the notice", description: "Tick to show the notice at the top of every page. Untick to hide it." }),
        tone: fields.select({
          label: "Kind of notice",
          options: [
            { label: "Information (green)", value: "info" },
            { label: "Important (gold)", value: "important" },
          ],
          defaultValue: "info",
        }),
        text: optional("Notice text", "One or two short sentences, e.g. “The Ashram will be closed to visitors on 14 April for Aradhana preparations.”"),
        linkLabel: optional("Link text (optional)", "e.g. “See the calendar”"),
        linkHref: optional("Link address (optional)", "A page of this site such as /ashram/calendar, or a full web address"),
      },
    }),

    schedule: singleton({
      label: "Daily timings & opening hours",
      path: "src/content/editable/schedule",
      format: { data: "json" },
      schema: {
        daily: fields.array(
          fields.object({
            time: line("Time (24-hour, e.g. 06:45)"),
            title: line("What happens"),
            place: optional("Where (optional)"),
            guestsOnly: fields.checkbox({ label: "Only for registered guests (meals)" }),
            until: optional("Until (optional, 24-hour, e.g. 14:00)", "For closures: when it reopens"),
          }),
          { label: "Daily routine", itemLabel: (p) => `${p.fields.time.value} — ${p.fields.title.value}` },
        ),
        facilities: fields.array(
          fields.object({ name: line("Place or office"), hours: line("Opening hours") }),
          { label: "Opening hours", itemLabel: (p) => p.fields.name.value },
        ),
        note: fields.text({ label: "Note under the timings", multiline: true }),
      },
    }),

    events: singleton({
      label: "Calendar of events",
      path: "src/content/events/events",
      format: { data: "json" },
      schema: {
        events: fields.array(
          fields.object({
            date: fields.date({ label: "Date", validation: { isRequired: true } }),
            name: line("Name of the day or festival"),
            kind: fields.select({
              label: "Kind",
              options: [
                { label: "Festival", value: "festival" },
                { label: "Devotee’s day", value: "devotee" },
                { label: "Punarvasu", value: "punarvasu" },
              ],
              defaultValue: "festival",
            }),
          }),
          { label: "Events", itemLabel: (p) => `${p.fields.date.value ?? ""} — ${p.fields.name.value}` },
        ),
      },
    }),

    contact: singleton({
      label: "Contact details",
      path: "src/content/editable/contact",
      format: { data: "json" },
      schema: {
        email: line("Main email (shown at the top of every page)"),
        phone: line("Main phone (shown at the top of every page)"),
        president: fields.object({ name: line("President’s name"), title: line("Title") }, { label: "President" }),
        address: fields.array(line("Address line"), { label: "Postal address", itemLabel: (p) => p.value }),
        phones: fields.array(
          fields.object({
            label: line("For"),
            numbers: fields.array(line("Number"), { label: "Numbers", itemLabel: (p) => p.value }),
          }),
          { label: "Phone numbers", itemLabel: (p) => p.fields.label.value },
        ),
        emails: fields.array(fields.object({ label: line("For"), address: line("Email address") }), {
          label: "Email addresses",
          itemLabel: (p) => `${p.fields.label.value}: ${p.fields.address.value}`,
        }),
        accommodationHours: fields.array(line("Hours"), { label: "Accommodation office hours", itemLabel: (p) => p.value }),
      },
    }),

    sevaka: singleton({
      label: "Ramana Sevaka answers",
      path: "src/content/editable/sevaka",
      format: { data: "json" },
      schema: {
        intro: fields.text({ label: "Welcome message", multiline: true }),
        note: fields.text({ label: "Note at the bottom (says it is not AI)", multiline: true }),
        suggestions: fields.array(line("Suggested question"), { label: "Suggested questions", itemLabel: (p) => p.value }),
        notFound: fields.object(
          {
            text: fields.text({ label: "Reply when nothing matches", multiline: true }),
            links: fields.array(fields.object({ label: line("Link text"), href: line("Link address") }), {
              label: "Links",
              itemLabel: (p) => p.fields.label.value,
            }),
          },
          { label: "When no answer is found" },
        ),
        answers: fields.array(
          fields.object({
            id: line("Short name (no spaces)", "Used only to tell answers apart, e.g. “stay”"),
            keys: fields.array(line("Word or phrase"), {
              label: "Words that lead to this answer",
              description: "Lower case. Short phrases a visitor might type, e.g. “book a room”.",
              itemLabel: (p) => p.value,
            }),
            text: fields.text({ label: "Answer", multiline: true, description: "Use only facts already on the website. A blank line starts a new paragraph." }),
            links: fields.array(fields.object({ label: line("Link text"), href: line("Link address") }), {
              label: "Links shown with the answer",
              itemLabel: (p) => p.fields.label.value,
            }),
            dynamic: fields.select({
              label: "Live details added to the answer",
              options: [
                { label: "None", value: "none" },
                { label: "What is happening now (from the daily timings)", value: "now" },
                { label: "Coming festivals (from the calendar)", value: "festival" },
              ],
              defaultValue: "none",
            }),
          }),
          { label: "Answers", itemLabel: (p) => p.fields.id.value },
        ),
      },
    }),
  },
});
