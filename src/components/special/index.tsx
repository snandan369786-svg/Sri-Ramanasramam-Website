import type { Page } from "@/lib/content";
import { allRoutes } from "@/lib/content";
import { Blocks } from "@/components/content/Blocks";
import { EmbeddedApp } from "@/components/media/EmbeddedApp";
import { AudioIndex } from "./AudioIndex";
import { BookGrid } from "./BookGrid";
import { Centres } from "./Centres";
import { Contact } from "./Contact";
import { Festivals } from "./Festivals";
import { Gallery } from "./Gallery";
import { PhotosIndex } from "./PhotosIndex";
import { DailySchedule } from "./Schedule";
import { Timeline } from "./Timeline";

type Special = { Component: (props: { page: Page }) => React.ReactNode; wide?: boolean };

function Activities({ page }: { page: Page }) {
  void page;
  return (
    <div className="space-y-16">
      <DailySchedule />
      <Festivals />
    </div>
  );
}

function Calendar({ page }: { page: Page }) {
  const app = page.blocks.find((b) => b.type === "external-app");
  return (
    <div className="space-y-16">
      <Festivals heading="The year at the Ashram" />
      {app && app.type === "external-app" && (
        <section aria-labelledby="cal-title">
          <h2 id="cal-title" className="caps text-[1.5rem] tracking-[0.1em] text-forest-deep">
            This year’s dates
          </h2>
          <p className="mt-3 text-muted">Exact dates of events at Sri Ramanasramam, kept up to date by the Ashram office.</p>
          <EmbeddedApp src={app.src} kind="calendar" title="Calendar of events at Sri Ramanasramam" />
        </section>
      )}
    </div>
  );
}

function AudioCollection({ page }: { page: Page }) {
  return <Blocks blocks={page.blocks} />;
}

export const special: Record<string, Special> = {
  "/bhagavan/timeline": { Component: Timeline },
  "/satsangh/centres": { Component: Centres, wide: true },
  "/resources/audio": { Component: AudioIndex, wide: true },
  "/resources/photos": { Component: PhotosIndex, wide: true },
  "/resources/publications": { Component: BookGrid, wide: true },
  "/resources/publications/other-languages": { Component: BookGrid, wide: true },
  "/resources/collected-works-of-vasishtha-kavyakantha-ganapati-muni": { Component: BookGrid, wide: true },
  "/resources/who-am-i-translations-from-original-tamil": { Component: BookGrid, wide: true },
  "/resources/ramana-oli": { Component: BookGrid, wide: true },
  "/ashram/activities": { Component: Activities },
  "/ashram/calendar": { Component: Calendar, wide: true },
  "/ashram/contact": { Component: Contact, wide: true },
};

// Every photo album uses the gallery
for (const r of allRoutes()) {
  if (r.startsWith("/resources/photos/")) special[r] = { Component: Gallery, wide: true };
  if (r.startsWith("/resources/audio/") && !special[r]) special[r] = { Component: AudioCollection };
}
