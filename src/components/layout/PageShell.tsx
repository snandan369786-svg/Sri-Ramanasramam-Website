import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight, Clock } from "lucide-react";
import { sectionFor, type NavSection } from "@/content/nav";
import { crumbs, neighbours } from "@/lib/content";

export function Breadcrumbs({ route, light = false }: { route: string; light?: boolean }) {
  const trail = crumbs(route);
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1 text-[0.9rem] ${light ? "text-on-dark-muted" : "text-muted"}`}>
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className={light ? "text-on-dark" : "text-ink"}>
                  {c.title}
                </span>
              ) : (
                <Link href={c.href} className="inline-flex min-h-8 items-center hover:underline">
                  {c.title}
                </Link>
              )}
              {!last && <ChevronRight aria-hidden className="h-3.5 w-3.5 opacity-60" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Banner with the section image, title and a gentle curved lower edge */
export function PageHero({
  route,
  title,
  blurb,
  minutes,
  image,
}: {
  route: string;
  title: string;
  blurb?: string;
  minutes?: number;
  image?: string;
}) {
  const sec = sectionFor(route);
  const img = image ?? sec?.image;
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-forest-deep text-on-dark">
      {img && (
        <Image src={img} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[50%_30%] opacity-35" />
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-deep/70 via-forest-deep/80 to-forest-deep" />
      <div className="container-page pb-24 pt-10 sm:pb-28 sm:pt-14">
        <Breadcrumbs route={route} light />
        {sec && (
          <p className="caps mt-10 text-[0.85rem] tracking-[0.24em] text-gold-light">
            <Link href={sec.href} className="hover:underline">
              {sec.title}
            </Link>
          </p>
        )}
        <h1 id="page-title" className="display mt-3 max-w-4xl text-[2.3rem] text-white sm:text-[3.6rem] lg:text-[4.2rem]">
          {title}
        </h1>
        {blurb && <p className="mt-4 max-w-2xl font-serif text-[1.3rem] italic leading-snug text-on-dark-muted sm:text-[1.45rem]">{blurb}</p>}
        {minutes && minutes > 1 && (
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-on-dark-muted">
            <Clock aria-hidden className="h-4 w-4 text-gold-light" /> {minutes} minute read
          </p>
        )}
      </div>
      {/* Curved lower edge */}
      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full text-white sm:h-16">
        <path d="M0,80 C360,10 1080,10 1440,80 L1440,80 L0,80 Z" fill="currentColor" />
      </svg>
    </section>
  );
}

function SectionNav({ sec, route }: { sec: NavSection; route: string }) {
  return (
    <nav aria-labelledby="section-nav-title" className="rounded-2xl border border-line bg-paper p-5">
      <h2 id="section-nav-title" className="caps text-[0.82rem] tracking-[0.2em] text-gold-ink">
        In {sec.title}
      </h2>
      <ul className="mt-3 space-y-0.5">
        {sec.pages.map((p) => {
          const active = p.href === route || (route.startsWith(p.href + "/") && p.href !== sec.href);
          return (
            <li key={p.href}>
              <Link
                href={p.href}
                aria-current={p.href === route ? "page" : undefined}
                className={`-mx-2 flex min-h-11 items-center rounded-lg border-l-[3px] px-3 text-[0.98rem] leading-snug ${
                  active ? "border-gold bg-white font-semibold text-forest-deep" : "border-transparent text-ink hover:bg-white hover:text-forest-deep"
                }`}
              >
                {p.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function PrevNext({ route }: { route: string }) {
  const { prev, next } = neighbours(route);
  if (!prev && !next) return null;
  return (
    <nav aria-label="Continue reading" className="mt-16 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className="group rounded-2xl border border-line p-5 hover:border-forest/40 hover:bg-paper">
          <span className="flex items-center gap-1.5 text-sm text-muted">
            <ArrowLeft aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Previous
          </span>
          <span className="mt-1 block font-serif text-[1.4rem] font-semibold text-forest-deep">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className="group rounded-2xl border border-line p-5 text-right hover:border-forest/40 hover:bg-paper">
          <span className="flex items-center justify-end gap-1.5 text-sm text-muted">
            Next <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-1 block font-serif text-[1.4rem] font-semibold text-forest-deep">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}

/** Two-column inner page: reading column + section navigation */
export function PageBody({ route, children, wide = false }: { route: string; children: React.ReactNode; wide?: boolean }) {
  const sec = sectionFor(route);
  return (
    <div className="container-page relative pb-6 pt-6 sm:pt-10">
      <div className={`grid gap-12 ${sec ? "lg:grid-cols-[16rem_1fr] xl:grid-cols-[17rem_1fr] xl:gap-16" : ""}`}>
        {sec && (
          <aside className="no-print order-last lg:order-first">
            <div className="lg:sticky lg:top-[136px] xl:top-28">
              <SectionNav sec={sec} route={route} />
            </div>
          </aside>
        )}
        <div className={wide ? "min-w-0" : "min-w-0 max-w-[46rem]"}>
          {children}
          <PrevNext route={route} />
        </div>
      </div>
    </div>
  );
}
