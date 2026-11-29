# Sri Ramanasramam — Website

A redesign of the www.gururamana.org home page in the style of the Sri Ramanasramam Dispensary site: green and white, built with Next.js 15, TypeScript and Tailwind CSS v4. Fully static.

## Run locally

```bash
npm install
npm run dev -- -p 3100   # http://localhost:3100
npm run build            # production build (stop the dev server first)
```

## Editing content

All text, links and the featured video live in [`src/content/site.ts`](src/content/site.ts).

| What | Where |
| --- | --- |
| Featured video (YouTube ID and title) | `featuredVideo` |
| Menus | `navGroups` |
| "Where to begin" steps | `newcomers` |
| Explore cards | `explore` |
| Visiting information | `visit` |
| Bookstore and app links | `bookstore` |
| Contact details and footer links | `contact`, `quickLinks`, `social` |

Links point to the full pages on www.gururamana.org.

## Accessibility

- **Video window:** the video plays in its own window over the page (`src/components/video/VideoProvider.tsx`). Keyboard focus moves into it, Esc or Close shuts it and stops the video, and focus returns to the button that opened it. Captions are on by default. Visitors can also pop it out into a separate browser window or open it on YouTube.
- **Accessibility settings** (top bar): text size (Standard / Large / Larger), high contrast, underline all links and reduce motion. Choices are saved in the browser and applied before the page appears.
- Text colours meet WCAG AA contrast. There is a "Skip to main content" link, focus rings are always visible, tap targets are at least 44px, menus work with the keyboard (Esc closes), and the system "reduce motion" setting is respected.
