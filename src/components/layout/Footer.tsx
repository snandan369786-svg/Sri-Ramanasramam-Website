import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/layout/LogoMark";
import { ArrowUpRight } from "lucide-react";
import { sections, utilityPages } from "@/content/nav";
import { apps, contact, dispensary, site, social } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 bg-forest-deep text-on-dark-muted">
      {/* Medallion straddling the top edge */}
      <div aria-hidden className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
        <LogoMark className="h-[120px] border-4 border-forest-deep" ring="ring-1 ring-gold/70" sizes="96px" />
      </div>

      <div className="container-page pb-10 pt-24">
        <p className="caps text-center text-[1.35rem] tracking-[0.16em] text-gold-light sm:text-[1.7rem]">{site.mantra}</p>
        <div aria-hidden className="ornament mx-auto mt-6 max-w-xs text-gold-light">
          <span className="h-2 w-2 rotate-45 bg-current" />
        </div>

        <nav aria-label="Footer" className="mt-14 grid grid-cols-2 gap-10 sm:grid-cols-4 lg:grid-cols-7">
          {sections.map((s) => (
            <div key={s.key}>
              <h2 className="caps text-[0.95rem] tracking-[0.14em] text-on-dark">
                <Link href={s.href} className="hover:text-gold-light">
                  {s.title}
                </Link>
              </h2>
              <ul className="mt-4 space-y-1.5 text-[0.95rem]">
                {s.pages.slice(s.href === s.pages[0].href ? 1 : 0, 8).map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="inline-block py-0.5 hover:text-on-dark hover:underline">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
                  {/* The Dispensary has its own website */}
          <div>
            <h2 className="caps text-[0.95rem] tracking-[0.14em] text-on-dark">
              <a href={dispensary.href} className="hover:text-gold-light">
                {dispensary.title}
              </a>
            </h2>
            <ul className="mt-4 space-y-1.5 text-[0.95rem]">
              {dispensary.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block py-0.5 hover:text-on-dark hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="mt-14 grid gap-10 border-t border-white/15 pt-12 md:grid-cols-3">
          <div>
            <h2 className="eyebrow text-gold-light">Sri Ramanasramam</h2>
            <address className="mt-4 not-italic leading-relaxed text-on-dark">
              {contact.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <Link href="/ashram/contact" className="mt-3 inline-flex min-h-11 items-center font-semibold text-on-dark underline decoration-gold-light/50 underline-offset-4 hover:decoration-gold-light">
              Map, phone numbers &amp; email
            </Link>
          </div>
          <div>
            <h2 className="eyebrow text-gold-light">Contact</h2>
            <ul className="mt-4 space-y-1.5">
              <li>
                <a href={`mailto:${site.email}`} className="text-on-dark hover:underline">
                  {site.email}
                </a>
              </li>
              {contact.phones[0].numbers.map((n) => (
                <li key={n}>
                  <a href={`tel:${n.replace(/\s/g, "")}`} className="text-on-dark hover:underline">
                    {n}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-gold-light">Follow &amp; download</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-on-dark ring-1 ring-white/25 hover:bg-white/10"
                  >
                    {s.label}
                    <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={apps.ios} target="_blank" rel="noopener noreferrer" className="rounded-lg">
                <Image src="/media/badges/app-store.png" alt="Download the Ramanasramam app on the App Store" width={150} height={50} />
              </a>
              <a href={apps.android} target="_blank" rel="noopener noreferrer" className="rounded-lg">
                <Image src="/media/badges/google-play.png" alt="Get the Ramanasramam app on Google Play" width={150} height={50} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Sri Ramanasramam, Tiruvannamalai. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {utilityPages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="hover:text-on-dark hover:underline">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
