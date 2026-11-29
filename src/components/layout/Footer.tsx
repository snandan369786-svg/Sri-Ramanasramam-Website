import { ArrowUpRight } from "lucide-react";
import { contact, quickLinks, site, social } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-forest-deep text-on-dark-muted">
      <div className="container-page pb-10 pt-16 sm:pt-20">
        <p className="display max-w-3xl text-[2rem] text-on-dark sm:text-[2.6rem]">
          {site.mantra}
        </p>

        <div className="mt-12 grid gap-12 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="eyebrow text-gold-light">Visit</h2>
            <address className="mt-4 text-[1.02rem] not-italic leading-relaxed text-on-dark">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={contact.mapAndContact}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-on-dark underline decoration-gold-light/50 underline-offset-4 hover:decoration-gold-light"
            >
              Map &amp; contact information
              <ArrowUpRight aria-hidden className="h-4 w-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div>
            <h2 className="eyebrow text-gold-light">Contact</h2>
            <dl className="mt-4 space-y-4 text-[1.02rem]">
              <div>
                <dt className="text-sm">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="text-on-dark underline-offset-4 hover:underline">
                    {site.email}
                  </a>
                </dd>
              </div>
              {contact.phones.map((p) => (
                <div key={p.label}>
                  <dt className="text-sm">{p.label} phone</dt>
                  {p.numbers.map((n) => (
                    <dd key={n}>
                      <a href={`tel:${n.replace(/\s/g, "")}`} className="text-on-dark underline-offset-4 hover:underline">
                        {n}
                      </a>
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>

          <nav aria-labelledby="footer-links">
            <h2 id="footer-links" className="eyebrow text-gold-light">
              Quick links
            </h2>
            <ul className="mt-4 space-y-1">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center text-[1.02rem] text-on-dark underline-offset-4 hover:underline"
                  >
                    {l.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">© {year} Sri Ramanasramam, Tiruvannamalai.</p>
          <ul aria-label="Follow the Ashram" className="flex flex-wrap gap-3">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-on-dark ring-1 ring-white/25 hover:bg-white/10"
                >
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
