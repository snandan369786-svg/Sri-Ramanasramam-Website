# Sri Ramanasramam — Website

A complete redesign of www.gururamana.org. Every page of the old site (111 pages, 646 photographs) now lives inside this site, with its own design, so visitors never bounce back to the old pages. The design takes its cue from vatican.va: inscriptional capitals, a centred medallion, curved banners and gold-ringed medallions, in green and white.

Built with Next.js 15 (App Router, fully static), TypeScript, Tailwind CSS v4 and Lucide icons.

## Run locally

```bash
npm install
npm run dev -- -p 3100   # http://localhost:3100
npm run build            # production build (stop the dev server first)
```

## Where things are

| What | Where |
| --- | --- |
| Menus, sections, page titles and one-line descriptions | `src/content/nav.ts` |
| Page text, photos, audio tracks (all 111 pages) | `src/content/generated/pages.json` |
| Contact details, featured video, app links, services | `src/content/site.ts` |
| Daily schedule, opening hours, festivals | `src/content/schedule.ts` |
| Photographs | `public/media/` |

Every page is built from `pages.json` by `src/app/[...slug]/page.tsx`. Pages with their own layouts (timeline, satsangh centres, audio library, publications, galleries, schedule, calendar, contact) are listed in `src/components/special/index.tsx`.

## What the site does

- **Video window:** featured video plays in its own accessible window (focus trapped, Esc closes, captions on, can pop out into a separate browser window).
- **Search:** instant search across every page — press `/` or Ctrl/⌘ K.
- **Live “Today at the Ashram”:** shows what is happening now and next, in Tiruvannamalai time, wherever the visitor is.
- **Audio:** every recording plays in the page with one shared player, and can be downloaded. Live Voice of Arunachala radio plays natively.
- **Galleries:** photo grids with a full-screen viewer (arrow keys, Esc); 360° Street View scenes load on request.
- **Satsangh centres:** searchable, filterable directory of 70+ centres; phone numbers and emails are tappable.
- **Accessibility settings:** text size, high contrast, underlined links, reduced motion — remembered per device. WCAG AA colours, skip link, visible focus, 44px targets, keyboard-operable menus, tabs and dialogs.
- Videos, maps and Street View load only when the visitor asks (privacy and speed).

## Things that stay on their own systems

These are separate applications, not pages, and are linked (or embedded) from the new pages:

- Accommodation booking — stay.gururamana.org
- Online bookstore — bookstore.gururamana.org
- Parayana web app — parayana.gururamana.org
- Books & journals full-text search — pro.gururamana.org
- Event calendar, newsletter sign-up, website support form and journal archives — Zoho forms, **embedded inside** the new pages

Audio (MP3), PDF and other downloadable files are served from `MEDIA_HOST` in `src/content/site.ts` (currently www.gururamana.org). Change that one value if the media library moves.

## Refreshing content from the old site

The scripts in `scripts/content/` crawl the old site, extract each page, convert it to `pages.json` and download images:

```bash
python3 -I scripts/content/crawl.py  <work>/crawl
python3 -I scripts/content/crawl2.py <work>/crawl
python3 -I scripts/content/extract.py <work>/crawl <work>/extract
python3 -I scripts/content/convert.py <work>/extract src/content/nav.ts src/content/generated/pages.json <work>/media.txt
python3 -I scripts/content/fetch_media.py <work>/media.txt public/media/site
```

Once the new site is the live one, edit `pages.json` directly instead.
