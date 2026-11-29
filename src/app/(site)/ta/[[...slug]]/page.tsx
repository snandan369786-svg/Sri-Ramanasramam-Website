import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Globe } from "lucide-react";
import { Blocks } from "@/components/content/Blocks";
import { EventCalendar } from "@/components/special/EventCalendar";
import { TA, TA_NAV, englishFor, getTamilPage, tamilRoutes } from "@/lib/tamil";

type Props = { params: Promise<{ slug?: string[] }> };

const routeOf = (slug?: string[]) => "/ta" + (slug?.length ? "/" + slug.join("/") : "");

export function generateStaticParams() {
  return tamilRoutes().map((r) => ({ slug: r === "/ta" ? [] : r.slice(4).split("/") }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = routeOf((await params).slug);
  const page = getTamilPage(route);
  if (!page) return {};
  return {
    title: route === "/ta" ? `${TA.site} — தமிழ்` : page.title,
    description: TA_NAV.find((n) => n.href === route)?.blurb ?? TA.site,
    alternates: { canonical: route, languages: { en: page.en, ta: route } },
  };
}

export default async function TamilPage({ params }: Props) {
  const route = routeOf((await params).slug);
  const page = getTamilPage(route);
  if (!page) notFound();
  const isHome = route === "/ta";
  const parent = route.split("/").length > 3 ? TA_NAV.find((n) => route.startsWith(n.href + "/")) : undefined;

  return (
    <div lang="ta" className="tamil">
      {/* Hero */}
      <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-forest-deep text-on-dark">
        <Image src={isHome ? "/media/portraits/ramana-closeup.jpg" : "/media/site/Bhagavan/Timeline/CAV_32_33_cave_first_photo-1.jpg"} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[50%_30%] opacity-30" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-deep/70 via-forest-deep/80 to-forest-deep" />
        <div className="container-page pb-24 pt-10 sm:pb-28 sm:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="பாதை">
              <ol className="flex flex-wrap items-center gap-1 text-[0.95rem] text-on-dark-muted">
                <li className="flex items-center gap-1">
                  <Link href="/ta" className="inline-flex min-h-8 items-center hover:underline" aria-current={isHome ? "page" : undefined}>
                    {TA.home}
                  </Link>
                </li>
                {parent && (
                  <li className="flex items-center gap-1">
                    <ChevronRight aria-hidden className="h-3.5 w-3.5 opacity-60" />
                    <Link href={parent.href} className="inline-flex min-h-8 items-center hover:underline">
                      {parent.title}
                    </Link>
                  </li>
                )}
                {!isHome && (
                  <li className="flex items-center gap-1">
                    <ChevronRight aria-hidden className="h-3.5 w-3.5 opacity-60" />
                    <span aria-current="page" className="text-on-dark">
                      {page.title}
                    </span>
                  </li>
                )}
              </ol>
            </nav>
            <Link href={page.en} lang="en" hrefLang="en" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-[0.95rem] font-semibold text-white hover:bg-white/10">
              <Globe aria-hidden className="h-4 w-4 text-gold-light" /> {TA.readEnglish}
            </Link>
          </div>
          <p className="mt-10 text-[1rem] font-semibold tracking-wide text-gold-light">
            {TA.site} · {TA.place}
          </p>
          <h1 id="page-title" className="mt-3 max-w-4xl font-serif text-[2.1rem] font-semibold leading-tight text-white sm:text-[3rem]">
            {isHome ? "பகவான் ஸ்ரீ ரமண மகரிஷி" : page.title}
          </h1>
        </div>
        <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-10 w-full text-white sm:h-16">
          <path d="M0,80 C360,10 1080,10 1440,80 L1440,80 L0,80 Z" fill="currentColor" />
        </svg>
      </section>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[17rem_1fr] lg:py-16">
        {/* Tamil menu */}
        <aside className="order-2 lg:order-1">
          <nav aria-labelledby="ta-nav-title" className="rounded-2xl border border-line bg-paper p-5 lg:sticky lg:top-28">
            <h2 id="ta-nav-title" className="text-[0.95rem] font-semibold text-gold-ink">
              {TA.menu}
            </h2>
            <ul className="mt-3 space-y-0.5">
              {[{ href: "/ta", title: TA.home }, ...TA_NAV].map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={n.href === route ? "page" : undefined}
                    className={`-mx-2 flex min-h-11 items-center rounded-lg border-l-[3px] px-3 text-[1rem] leading-snug ${
                      n.href === route ? "border-gold bg-white font-semibold text-forest-deep" : "border-transparent text-ink hover:bg-white hover:text-forest-deep"
                    }`}
                  >
                    {n.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 text-[0.9rem] leading-relaxed text-muted">{TA.englishOnly}</p>
          </nav>
        </aside>

        <div className="order-1 min-w-0 lg:order-2">
          <div className="prose-tamil max-w-3xl">
            <Blocks blocks={page.blocks} />
          </div>

          {route === "/ta/ashram/calendar" && <EventCalendar lang="ta" />}

          {isHome && (
            <section aria-labelledby="ta-explore" className="mt-16">
              <h2 id="ta-explore" className="text-center font-serif text-[1.6rem] font-semibold text-forest-deep">
                தமிழில் படிக்க
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {TA_NAV.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-colors hover:border-forest/40 hover:bg-paper">
                      <span className="font-serif text-[1.35rem] font-semibold leading-tight text-forest-deep">{n.title}</span>
                      <span className="mt-1 text-[0.98rem] leading-snug text-muted">{n.blurb}</span>
                      <span aria-hidden className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest">
                        {TA.read} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!isHome && (
            <p className="mt-14 border-t border-line pt-8">
              <Link href={englishFor(route)} lang="en" hrefLang="en" className="inline-flex min-h-12 items-center gap-2 font-semibold text-forest hover:underline">
                {TA.readEnglish} <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
