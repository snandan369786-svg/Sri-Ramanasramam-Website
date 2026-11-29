import Image from "next/image";
import { ArrowRight, ArrowUpRight, Headphones, Play } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PlayVideoButton, VideoProvider } from "@/components/video/VideoProvider";
import {
  bookstore,
  explore,
  featuredVideo,
  hero,
  mantraAudio,
  newcomers,
  site,
  visit,
} from "@/content/site";

const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;
const NewTabNote = () => <span className="sr-only"> (opens in a new tab)</span>;

function SectionTitle({
  id,
  eyebrow,
  children,
  light = false,
}: {
  id: string;
  eyebrow: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <>
      <p className={`eyebrow flex items-center gap-3 ${light ? "text-gold-light" : "text-gold-ink"}`}>
        <span aria-hidden className={`h-px w-10 ${light ? "bg-gold-light/70" : "bg-gold"}`} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`display mt-4 text-[2.4rem] sm:text-5xl lg:text-[3.4rem] ${light ? "text-on-dark" : "text-forest-deep"}`}
      >
        {children}
      </h2>
    </>
  );
}

export default function Home() {
  return (
    <VideoProvider>
      <div id="top" />
      <Header />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="hero-title"
          className="relative overflow-hidden bg-gradient-to-b from-paper to-white"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-mist blur-3xl"
          />
          <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-24">
            <div>
              <p className="fade-up eyebrow text-gold-ink">Bhagavan</p>
              <h1
                id="hero-title"
                className="fade-up display mt-4 text-[3.3rem] text-forest-deep sm:text-[4.4rem] lg:text-[5.2rem]"
                style={{ "--delay": "100ms" } as React.CSSProperties}
              >
                Sri Ramana
                <span className="block italic text-forest-soft">Maharshi</span>
              </h1>
              <p
                className="fade-up mt-7 max-w-[38rem] text-[1.15rem] leading-[1.8] text-muted sm:text-[1.2rem]"
                style={{ "--delay": "200ms" } as React.CSSProperties}
              >
                {hero.intro}
              </p>
              <div
                className="fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
                style={{ "--delay": "300ms" } as React.CSSProperties}
              >
                <PlayVideoButton className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-forest px-7 py-2 text-left text-[1.05rem] leading-snug font-semibold text-white shadow-lg shadow-forest/20 transition-colors hover:bg-forest-deep">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                    <Play aria-hidden className="h-4 w-4 fill-current" />
                  </span>
                  Watch: {featuredVideo.title}
                </PlayVideoButton>
                <a
                  href="#begin"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-forest/30 px-7 text-[1.05rem] font-semibold text-forest-deep transition-colors hover:border-forest hover:bg-mist"
                >
                  New here? Start here
                  <ArrowRight aria-hidden className="h-5 w-5" />
                </a>
              </div>
            </div>

            <figure className="fade-up mx-auto w-full max-w-[26rem] lg:max-w-none" style={{ "--delay": "150ms" } as React.CSSProperties}>
              <div className="relative rounded-t-[999px] rounded-b-3xl bg-forest p-3 soft-shadow">
                <div className="relative aspect-[1115/1500] overflow-hidden rounded-t-[999px] rounded-b-2xl">
                  <Image
                    src="/images/ramana-portrait.jpg"
                    alt="Colour photograph of Bhagavan Sri Ramana Maharshi, white-haired and smiling gently, against a green wall"
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-4 text-center text-[0.95rem] text-muted">
                Bhagavan Sri Ramana Maharshi (1879 – 1950)
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Quote ────────────────────────────────────────────────────── */}
        <section aria-label="A teaching of Bhagavan" className="bg-forest text-on-dark">
          <figure className="container-page py-14 text-center sm:py-16">
            <blockquote className="display mx-auto max-w-4xl text-[1.9rem] italic leading-snug sm:text-[2.5rem]">
              “Your own Self-realisation is the greatest service you can render the world.”
            </blockquote>
            <figcaption className="eyebrow mt-6 text-gold-light">— Sri Ramana Maharshi</figcaption>
          </figure>
        </section>

        {/* ── For those new ───────────────────────────────────────────── */}
        <section id="begin" aria-labelledby="begin-title" className="py-20 sm:py-28">
          <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <SectionTitle id="begin-title" eyebrow="For those new to Ramana Maharshi">
                Where to begin
              </SectionTitle>
              {newcomers.paragraphs.map((p) => (
                <p key={p.slice(0, 20)} className="mt-6 max-w-xl text-[1.1rem] leading-[1.8] text-muted">
                  {p}
                </p>
              ))}
              <div className="relative mt-10 aspect-[1600/1236] overflow-hidden rounded-3xl soft-shadow">
                <Image
                  src="/images/ramana-seated.jpg"
                  alt="Sri Ramana Maharshi seated cross-legged on a couch, wearing a white loincloth, a walking stick beside him"
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-forest-deep">A simple path, step by step</h3>
              <ol className="mt-6 space-y-4">
                {newcomers.steps.map((step, i) => (
                  <li key={step.title} className="flex gap-5 rounded-2xl border border-line bg-white p-5 sm:p-6 soft-shadow">
                    <span
                      aria-hidden
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mist font-serif text-2xl font-bold text-forest"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="text-[1.2rem] font-semibold text-forest-deep">
                        <span className="sr-only">Step {i + 1}: </span>
                        {step.title}
                      </h4>
                      <p className="mt-1.5 leading-relaxed text-muted">{step.text}</p>
                      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                        {"internal" in step.link ? (
                          <a href={step.link.href} className="link inline-flex items-center gap-1.5">
                            {step.link.label}
                            <ArrowRight aria-hidden className="h-4 w-4" />
                          </a>
                        ) : (
                          <a href={step.link.href} {...NEW_TAB} className="link inline-flex items-center gap-1.5">
                            {step.link.label}
                            <ArrowUpRight aria-hidden className="h-4 w-4" />
                            <NewTabNote />
                          </a>
                        )}
                        {"extra" in step && step.extra && (
                          <a href={step.extra.href} {...NEW_TAB} className="link inline-flex items-center gap-1.5">
                            {step.extra.label}
                            <ArrowUpRight aria-hidden className="h-4 w-4" />
                            <NewTabNote />
                          </a>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Watch and listen ─────────────────────────────────────────── */}
        <section id="watch" aria-labelledby="watch-title" className="bg-forest-deep py-20 text-on-dark sm:py-28">
          <div className="container-page grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionTitle id="watch-title" eyebrow="Join us online" light>
                Watch &amp; listen
              </SectionTitle>
              <p className="mt-6 max-w-lg text-[1.1rem] leading-[1.8] text-on-dark-muted">
                {featuredVideo.description} The video opens in its own window, with captions
                switched on.
              </p>
              <PlayVideoButton className="mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-white px-7 text-[1.05rem] font-semibold text-forest-deep transition-colors hover:bg-mist">
                <Play aria-hidden className="h-5 w-5 fill-current" />
                Play “{featuredVideo.title}”
              </PlayVideoButton>
              <p className="mt-5">
                <a
                  href={featuredVideo.channel}
                  {...NEW_TAB}
                  className="inline-flex items-center gap-1.5 font-semibold text-gold-light underline decoration-gold-light/50 underline-offset-4 hover:decoration-gold-light"
                >
                  More videos on the Ashram’s YouTube channel
                  <ArrowUpRight aria-hidden className="h-4 w-4" />
                  <NewTabNote />
                </a>
              </p>

              <div className="mt-12 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/15 sm:p-6">
                <h3 className="flex items-center gap-2.5 text-lg font-semibold">
                  <Headphones aria-hidden className="h-5 w-5 text-gold-light" />
                  {mantraAudio.title}
                </h3>
                <p className="mt-1 text-[0.95rem] text-on-dark-muted">
                  Listen to the chant of “{site.mantra}”.
                </p>
                <audio controls preload="none" src={mantraAudio.src} className="mt-4 w-full">
                  Your browser cannot play this audio.{" "}
                  <a href={mantraAudio.src}>Download the chant</a>.
                </audio>
              </div>
            </div>

            <PlayVideoButton className="group relative block w-full overflow-hidden rounded-3xl text-left ring-1 ring-white/15">
              <span className="relative block aspect-video">
                <Image
                  src="/images/ramana-closeup.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 55vw, 92vw"
                  className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
                <span
                  aria-hidden
                  className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-forest-deep shadow-2xl transition-transform group-hover:scale-110"
                >
                  <Play className="ml-1 h-10 w-10 fill-current" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <span className="eyebrow block text-gold-light">Play video</span>
                  <span className="display mt-1 block text-[1.8rem] text-white sm:text-[2.3rem]">
                    {featuredVideo.title}
                  </span>
                </span>
              </span>
            </PlayVideoButton>
          </div>
        </section>

        {/* ── Explore ──────────────────────────────────────────────────── */}
        <section id="explore" aria-labelledby="explore-title" className="py-20 sm:py-28">
          <div className="container-page">
            <SectionTitle id="explore-title" eyebrow="Explore">
              Teachings, Ashram &amp; resources
            </SectionTitle>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {explore.map((card) => (
                <li
                  key={card.title}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white soft-shadow transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 92vw"
                      className={`object-cover transition-transform duration-700 group-hover:scale-105 ${card.position}`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[1.25rem] font-semibold leading-snug text-forest-deep">
                      <a href={card.href} {...NEW_TAB} className="after:absolute after:inset-0 after:content-[''] hover:underline">
                        {card.title}
                        <NewTabNote />
                      </a>
                    </h3>
                    <p className="mt-2 flex-1 leading-relaxed text-muted">{card.text}</p>
                    <span aria-hidden className="mt-4 inline-flex items-center gap-1.5 font-semibold text-forest">
                      Read more <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Visit ────────────────────────────────────────────────────── */}
        <section id="visit" aria-labelledby="visit-title" className="bg-paper py-20 sm:py-28">
          <div className="container-page grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <SectionTitle id="visit-title" eyebrow="For newcomers visiting the Ashram">
                Visiting Sri Ramanasramam
              </SectionTitle>
              {visit.paragraphs.map((p) => (
                <p key={p.slice(0, 20)} className="mt-6 text-[1.1rem] leading-[1.8] text-muted">
                  {p}
                </p>
              ))}
              <div className="mt-8 rounded-2xl border-l-4 border-gold bg-white p-5 sm:p-6">
                <h3 className="font-semibold text-forest-deep">A note on etiquette</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{visit.etiquette}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl bg-forest p-7 text-on-dark sm:p-8">
                <h3 className="eyebrow text-gold-light">At a glance</h3>
                <dl className="mt-5 divide-y divide-white/15">
                  {visit.facts.map((f) => (
                    <div key={f.term} className="py-3.5 first:pt-0 last:pb-0">
                      <dt className="text-[0.9rem] font-semibold uppercase tracking-wider text-gold-light">{f.term}</dt>
                      <dd className="mt-1 text-[1.05rem] leading-snug">{f.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <nav aria-labelledby="plan-title" className="rounded-3xl border border-line bg-white p-7 sm:p-8">
                <h3 id="plan-title" className="text-lg font-semibold text-forest-deep">
                  Plan your visit
                </h3>
                <ul className="mt-4 divide-y divide-line">
                  {visit.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        {...NEW_TAB}
                        className="flex min-h-12 items-center justify-between gap-3 py-2 text-[1.05rem] font-medium text-forest-deep hover:text-forest hover:underline"
                      >
                        {l.label}
                        <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-gold-ink" />
                        <NewTabNote />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        {/* ── Bookstore & app ──────────────────────────────────────────── */}
        <section id="bookstore" aria-labelledby="bookstore-title" className="py-20 sm:py-28">
          <div className="container-page">
            <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-mist p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:gap-16 lg:p-16">
              <Image
                src="/images/books.png"
                alt="Covers of the books “Who am I?” in English and “Sri Ramana Nootrirattu” in Tamil"
                width={391}
                height={326}
                className="mx-auto h-auto w-64 sm:w-80"
              />
              <div>
                <SectionTitle id="bookstore-title" eyebrow="Books & publications">
                  Read Bhagavan’s words
                </SectionTitle>
                <p className="mt-5 max-w-2xl text-[1.1rem] leading-[1.8] text-muted">
                  The Ashram makes as much literature as possible free to read online. Printed books
                  in English, Tamil and many other languages can be ordered from the online bookstore
                  and are available at locations across India and abroad.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={bookstore.href}
                    {...NEW_TAB}
                    className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-forest px-7 text-[1.05rem] font-semibold text-white hover:bg-forest-deep"
                  >
                    Visit the online bookstore
                    <ArrowUpRight aria-hidden className="h-5 w-5" />
                    <NewTabNote />
                  </a>
                  <a
                    href={bookstore.publications}
                    {...NEW_TAB}
                    className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-forest/30 bg-white px-7 text-[1.05rem] font-semibold text-forest-deep hover:border-forest"
                  >
                    Free publications
                    <ArrowUpRight aria-hidden className="h-5 w-5" />
                    <NewTabNote />
                  </a>
                </div>

                <div className="mt-10 border-t border-line pt-8">
                  <h3 className="text-lg font-semibold text-forest-deep">Get the Ramanasramam app</h3>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={bookstore.apps.ios} {...NEW_TAB} className="rounded-lg">
                      <Image src="/images/badge-app-store.png" alt="Download on the App Store" width={180} height={60} />
                    </a>
                    <a href={bookstore.apps.android} {...NEW_TAB} className="rounded-lg">
                      <Image src="/images/badge-google-play.png" alt="Get it on Google Play" width={180} height={60} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </VideoProvider>
  );
}
