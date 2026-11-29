import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/content/site";
import { MapEmbed } from "@/components/media/MapEmbed";
import type { Page } from "@/lib/content";

export function Contact({ page }: { page: Page }) {
  void page;
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2">
        <section aria-labelledby="c-address" className="rounded-2xl bg-forest p-6 text-on-dark sm:p-7">
          <h2 id="c-address" className="flex items-center gap-2 eyebrow text-gold-light">
            <MapPin aria-hidden className="h-4 w-4" /> Address
          </h2>
          <address className="mt-4 font-serif text-[1.45rem] not-italic leading-snug text-white">
            {contact.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <p className="mt-5 border-t border-white/15 pt-4">
            <span className="block font-serif text-[1.2rem] text-white">{contact.president.name}</span>
            <span className="eyebrow mt-1 block text-[0.72rem] text-gold-light">{contact.president.title}</span>
          </p>
        </section>

        <section aria-labelledby="c-phone" className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 id="c-phone" className="flex items-center gap-2 eyebrow text-gold-ink">
            <Phone aria-hidden className="h-4 w-4" /> Telephone
          </h2>
          <dl className="mt-4 space-y-4">
            {contact.phones.map((p) => (
              <div key={p.label}>
                <dt className="text-sm text-muted">{p.label}</dt>
                {p.numbers.map((n) => (
                  <dd key={n}>
                    <a href={`tel:${n.replace(/\s/g, "")}`} className="text-[1.15rem] font-semibold text-forest-deep underline-offset-4 hover:underline">
                      {n}
                    </a>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
          <p className="mt-5 flex items-start gap-2 text-sm text-muted">
            <Clock aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" />
            Accommodation office: {contact.accommodationHours.join(" and ")}
          </p>
        </section>
      </div>

      <section aria-labelledby="c-email" className="mt-5 rounded-2xl border border-line bg-paper p-6 sm:p-7">
        <h2 id="c-email" className="flex items-center gap-2 eyebrow text-gold-ink">
          <Mail aria-hidden className="h-4 w-4" /> Email
        </h2>
        <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {contact.emails.map((e) => (
            <div key={e.address}>
              <dt className="text-sm text-muted">{e.label}</dt>
              <dd>
                <a href={`mailto:${e.address}`} className="break-all text-[1.05rem] font-semibold text-forest-deep underline-offset-4 hover:underline">
                  {e.address}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <h2 className="caps mt-14 text-[1.5rem] tracking-[0.1em] text-forest-deep">Finding the Ashram</h2>
      <p className="mt-3 text-muted">
        About 3 km from Tiruvannamalai railway station and bus stands, and 2 km south-west of the great Arunachaleswara Temple.
      </p>
      <MapEmbed />
    </div>
  );
}
