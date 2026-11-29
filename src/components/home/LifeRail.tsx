import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";

type Item = { title: string; href: string; blurb: string; image: string };

/** The chapters of Bhagavan's life as gold-ringed medallions */
export function LifeRail({ pages }: { pages: Item[] }) {
  return (
    <section aria-labelledby="life-title" className="mt-24 bg-ivory py-16 sm:py-20">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="caps text-[0.85rem] tracking-[0.24em] text-gold-ink">His Life</p>
            <h2 id="life-title" className="caps mt-3 text-[1.7rem] text-forest-deep sm:text-[2.8rem]">
              From Tiruchuzhi to Arunachala
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/bhagavan/life-in-pictures"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white shadow-lg shadow-forest/20 hover:bg-forest-deep"
            >
              <Images aria-hidden className="h-5 w-5" /> His life in pictures
            </Link>
            <Link href="/bhagavan" className="inline-flex min-h-12 items-center gap-1.5 px-2 font-semibold text-forest hover:underline">
              Read his life <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <ol className="rail mt-12 flex gap-6 overflow-x-auto pb-6 lg:grid lg:grid-cols-6 lg:overflow-visible">
          {pages.map((p, i) => (
            <li key={p.href} className="w-40 shrink-0 lg:w-auto">
              <Link href={p.href} className="group block text-center">
                <span className="relative mx-auto block aspect-square w-36 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-ink p-[5px] shadow-[0_14px_30px_-16px_rgba(122,90,28,0.9)] transition-transform duration-300 group-hover:-translate-y-1.5 sm:w-40">
                  <span className="relative block h-full w-full overflow-hidden rounded-full border-4 border-ivory bg-mist">
                    <Image src={p.image} alt="" fill sizes="160px" className="object-cover grayscale-[15%] transition-all duration-500 group-hover:scale-110 group-hover:grayscale-0" />
                  </span>
                </span>
                <span className="caps mt-2 block text-[0.75rem] tracking-[0.2em] text-gold-ink">
                  {["I", "II", "III", "IV", "V", "VI"][i]}
                </span>
                <span className="mt-1 block font-serif text-[1.3rem] font-semibold leading-tight text-forest-deep group-hover:underline">{p.title}</span>
                <span className="mt-1 block text-[0.9rem] leading-snug text-muted">{p.blurb}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
