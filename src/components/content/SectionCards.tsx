import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sectionFor } from "@/content/nav";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV"];

/** On a section's landing page: every page in the section, as cards */
export function SectionCards({ route }: { route: string }) {
  const sec = sectionFor(route);
  if (!sec) return null;
  const pages = sec.pages.filter((p) => p.href !== route);
  return (
    <section aria-labelledby="explore-section" className="mt-16">
      <div aria-hidden className="ornament mb-8">
        <span className="h-2 w-2 rotate-45 bg-current" />
      </div>
      <h2 id="explore-section" className="caps text-center text-[1.3rem] tracking-[0.16em] text-forest-deep">
        {sec.exploreTitle ?? `Explore ${sec.title}`}
      </h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {pages.map((p, i) => (
          <li key={p.href}>
            <Link
              href={p.href}
              className="group flex h-full gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-forest/40 hover:bg-paper"
            >
              <span aria-hidden className="caps w-9 shrink-0 pt-1 text-[0.95rem] text-gold-ink">
                {ROMAN[i]}
              </span>
              <span className="min-w-0">
                <span className="block font-serif text-[1.35rem] font-semibold leading-tight text-forest-deep">{p.title}</span>
                <span className="mt-1 block text-[0.98rem] leading-snug text-muted">{p.blurb}</span>
                <span aria-hidden className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest">
                  Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
