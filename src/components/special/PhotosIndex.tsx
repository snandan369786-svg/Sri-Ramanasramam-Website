import Image from "next/image";
import Link from "next/link";
import { getPage, type Page } from "@/lib/content";

const ALBUMS = [
  { href: "/resources/photos/sri-ramana-maharshi", title: "Sri Ramana Maharshi", text: "Restored and coloured photographs of Bhagavan, from his youth to his last years." },
  { href: "/resources/photos/arunachala-hill", title: "Arunachala", text: "The Hill in every season and light." },
  { href: "/resources/photos/ashram-events", title: "Ashram Events", text: "Jayanti, Aradhana, Pongal and other recent celebrations." },
  { href: "/resources/photos/panoramic-views", title: "360° Views", text: "Stand inside Bhagavan’s Shrine, Mother’s Shrine and Skandashram." },
];

function cover(route: string) {
  const p = getPage(route);
  const f = p?.blocks.find((b) => b.type === "figure");
  return f && f.type === "figure" ? f.src : "/media/portraits/ramana-seated.jpg";
}

function count(route: string) {
  const p = getPage(route);
  return p ? p.blocks.filter((b) => b.type === "figure").length : 0;
}

export function PhotosIndex({ page }: { page: Page }) {
  void page;
  return (
    <div>
      <p className="font-serif text-[1.35rem] italic leading-relaxed text-muted">
        Photographs of Bhagavan, of Arunachala and of life at the Ashram today.
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {ALBUMS.map((a) => (
          <li key={a.href}>
            <Link href={a.href} className="group block overflow-hidden rounded-3xl border border-line bg-white hover:border-forest/40">
              <span className="relative block aspect-[4/3] overflow-hidden bg-mist">
                <Image src={cover(a.href)} alt="" fill sizes="(min-width:1024px) 34vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent" />
                <span className="caps absolute bottom-4 left-5 text-[1.4rem] tracking-[0.1em] text-white">{a.title}</span>
              </span>
              <span className="block p-5">
                <span className="block text-muted">{a.text}</span>
                <span className="mt-2 block text-sm font-semibold text-gold-ink">
                  {count(a.href)} {a.href.endsWith("events") ? "albums" : a.href.endsWith("views") ? "views" : "photographs"}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
