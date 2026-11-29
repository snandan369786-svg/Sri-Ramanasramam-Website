import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { closingQuote, eras, moments, type Moment } from "@/content/lifeInPictures";
import { EraNav } from "./EraNav";

function Photo({ m, priority }: { m: Moment; priority?: boolean }) {
  return (
    <figure className="group">
      <div className="rounded-[1.75rem] bg-gradient-to-br from-gold-light via-gold to-gold-ink p-[3px] shadow-[0_24px_50px_-28px_rgba(18,58,39,0.7)]">
        <div className={`relative overflow-hidden rounded-[1.6rem] ${m.contain ? "bg-forest-deep" : "bg-mist"}`}>
          <div className="relative aspect-[4/3]">
            <Image
              src={m.image}
              alt={m.alt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 42vw, 92vw"
              className={`${m.contain ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.03]`}
            />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center font-serif text-[1.05rem] italic text-muted">{m.caption}</figcaption>
    </figure>
  );
}

function MomentRow({ m, i, priority }: { m: Moment; i: number; priority?: boolean }) {
  const flip = i % 2 === 1;
  return (
    <li className="relative grid items-center gap-6 py-10 lg:grid-cols-2 lg:gap-24 lg:py-14">
      {/* Marker on the spine */}
      <span
        aria-hidden
        className="absolute left-[11px] top-12 z-10 h-5 w-5 rounded-full border-4 border-white bg-gold shadow ring-1 ring-gold/50 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
      />
      <div className={`pl-12 lg:pl-0 ${flip ? "lg:order-2" : ""}`}>
        <Photo m={m} priority={priority} />
      </div>
      <div className={`pl-12 lg:pl-0 ${flip ? "lg:order-1 lg:text-right" : ""}`}>
        <p className="caps text-[2.4rem] leading-none tracking-[0.06em] text-forest sm:text-[3rem]">{m.year}</p>
        {m.date && <p className="eyebrow mt-2 text-gold-ink">{m.date}</p>}
        <h3 className="mt-3 font-serif text-[1.75rem] font-semibold leading-tight text-forest-deep sm:text-[2rem]">{m.title}</h3>
        <p className={`mt-3 text-[1.08rem] leading-[1.8] text-ink/85 ${flip ? "lg:ml-auto" : ""} max-w-xl`}>{m.text}</p>
        {m.link && (
          <Link
            href={m.link.href}
            className={`mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest`}
          >
            {m.link.label} <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        )}
      </div>
    </li>
  );
}

/** Bhagavan's life as a pictorial timeline, grouped into four eras */
export function LifeInPictures() {
  let n = 0;
  return (
    <div className="container-page pb-6">
      <p className="mx-auto mt-4 max-w-3xl text-center font-serif text-[1.4rem] italic leading-relaxed text-muted sm:text-[1.55rem]">
        From a house beside a temple in Tiruchuzhi to the foot of the holy Hill — seventy years, in photographs.
      </p>

      <EraNav eras={eras} />

      {eras.map((era) => {
        const list = moments.filter((m) => m.era === era.key);
        return (
          <section key={era.key} id={`era-${era.key}`} aria-labelledby={`era-title-${era.key}`} className="scroll-mt-44 pt-16 xl:scroll-mt-56">
            <header className="text-center">
              <p className="eyebrow text-gold-ink">{era.years}</p>
              <h2 id={`era-title-${era.key}`} className="caps mt-2 text-[2rem] tracking-[0.12em] text-forest-deep sm:text-[2.6rem]">
                {era.title}
              </h2>
              <div aria-hidden className="ornament mx-auto mt-4 max-w-[14rem]">
                <span className="h-2 w-2 rotate-45 bg-current" />
              </div>
            </header>
            <ol className="relative mt-6">
              {/* The spine */}
              <span aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-gold/0 via-gold/60 to-gold/0 lg:left-1/2" />
              {list.map((m) => {
                const i = n++;
                return <MomentRow key={`${m.year}-${m.title}`} m={m} i={i} priority={i < 2} />;
              })}
            </ol>
          </section>
        );
      })}

      <figure className="mx-auto mt-20 max-w-3xl rounded-[2rem] bg-forest-deep px-8 py-14 text-center text-on-dark sm:px-14">
        <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full ring-2 ring-gold/70 ring-offset-4 ring-offset-forest-deep">
          <Image src="/media/portraits/ramana-mark.png" alt="" fill sizes="96px" className="object-cover" />
        </div>
        <blockquote className="mt-8 font-serif text-[1.8rem] italic leading-snug text-white sm:text-[2.2rem]">“{closingQuote.text}”</blockquote>
        <figcaption className="caps mt-5 text-[0.9rem] tracking-[0.22em] text-gold-light">— {closingQuote.cite}</figcaption>
      </figure>

      <p className="mt-10 text-center">
        <Link href="/bhagavan/timeline" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-forest/30 px-6 font-semibold text-forest-deep hover:border-forest hover:bg-mist">
          See the detailed year-by-year timeline <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </p>
    </div>
  );
}
