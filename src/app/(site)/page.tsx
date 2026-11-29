import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, MapPin, Play } from "lucide-react";
import { sections } from "@/content/nav";
import { featuredVideo, site } from "@/content/site";
import { firstImage } from "@/lib/content";
import { PlayVideoButton } from "@/components/video/VideoProvider";
import { NowAtAshram } from "@/components/special/Schedule";
import { HomeTabs } from "@/components/home/HomeTabs";
import { LifeRail } from "@/components/home/LifeRail";

export default function Home() {
  const bhagavan = sections[0];
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-gradient-to-b from-[#cfe3d6] via-[#eef5f0] to-white">
        {/* soft light behind the portrait */}
        <div aria-hidden className="absolute right-[-10%] top-[-20%] -z-10 h-[46rem] w-[46rem] rounded-full bg-white/70 blur-3xl" />
        <div className="container-page grid items-end gap-6 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20">
          <div className="pb-10 lg:pb-32">
            <p className="caps fade-up text-[0.85rem] tracking-[0.3em] text-gold-ink">{site.mantra}</p>
            <h1
              id="hero-title"
              className="caps fade-up mt-6 text-[2.6rem] leading-[1.04] text-forest-deep sm:text-[4.4rem] lg:text-[5.2rem]"
              style={{ "--delay": "100ms" } as React.CSSProperties}
            >
              Sri Ramana
              <span className="block">Maharshi</span>
            </h1>
            <p
              className="fade-up mt-6 max-w-xl font-serif text-[1.35rem] leading-relaxed text-ink/85 sm:text-[1.5rem]"
              style={{ "--delay": "200ms" } as React.CSSProperties}
            >
              At sixteen he enquired into the source of his being and awoke to the Self. For fifty-four years at
              Arunachala he pointed seekers to one question: <em className="text-forest">Who am I?</em>
            </p>
            <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--delay": "300ms" } as React.CSSProperties}>
              <Link
                href="/teachings/who-am-i"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-forest px-7 text-[1.05rem] font-semibold text-white shadow-lg shadow-forest/25 hover:bg-forest-deep"
              >
                <BookOpen aria-hidden className="h-5 w-5" /> Read “Who am I?”
              </Link>
              <PlayVideoButton className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-forest/30 bg-white/70 px-7 text-[1.05rem] font-semibold text-forest-deep hover:border-forest hover:bg-white">
                <Play aria-hidden className="h-5 w-5 fill-current" /> Watch: {featuredVideo.title}
              </PlayVideoButton>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <Image
              src="/media/portraits/ramana-portrait.jpg"
              alt="Bhagavan Sri Ramana Maharshi, white-haired and smiling, against a green wall"
              width={1115}
              height={1600}
              priority
              sizes="(min-width: 1024px) 44vw, 90vw"
              className="h-auto w-full rounded-t-[999px]"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent to-white" />
          </div>
        </div>
        <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-16 w-full text-white sm:h-28">
          <path d="M0,120 C320,10 1120,10 1440,120 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Inscription pill, like a seal beneath the hero */}
      <div className="relative z-10 -mt-7 flex justify-center">
        <Link
          href="/bhagavan"
          className="caps inline-flex min-h-14 items-center gap-3 rounded-full bg-gold px-8 text-[0.95rem] tracking-[0.18em] text-forest-deep shadow-lg hover:bg-gold-light"
        >
          The Sage of Arunachala <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>

      {/* ── Today ─────────────────────────────────────────────────────── */}
      <section aria-label="Today at the Ashram" className="container-page mt-14">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-forest-deep p-6 text-on-dark sm:p-7">
            <p className="caps text-[0.8rem] tracking-[0.22em] text-gold-light">Today at the Ashram</p>
            <div className="mt-4">
              <NowAtAshram dark />
            </div>
            <Link href="/ashram/activities" className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-semibold text-gold-light hover:underline">
              Full daily schedule <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
          <Link href="/ashram/visiting" className="group rounded-3xl border border-line bg-paper p-6 hover:border-forest/40 sm:p-7">
            <p className="caps text-[0.8rem] tracking-[0.22em] text-gold-ink">Visit</p>
            <p className="mt-4 font-serif text-[1.6rem] font-semibold leading-tight text-forest-deep">Plan a visit to Sri Ramanasramam</p>
            <p className="mt-2 text-muted">Travel, accommodation, dress code and what to see — open to all, free of charge.</p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-forest">
              <MapPin aria-hidden className="h-4 w-4" /> Tiruvannamalai, Tamil Nadu
            </span>
          </Link>
          <Link href="/resources/audio" className="group rounded-3xl border border-line bg-paper p-6 hover:border-forest/40 sm:p-7">
            <p className="caps text-[0.8rem] tracking-[0.22em] text-gold-ink">Listen</p>
            <p className="mt-4 font-serif text-[1.6rem] font-semibold leading-tight text-forest-deep">The daily chanting, hymns and talks</p>
            <p className="mt-2 text-muted">Hundreds of recordings — Aksharamanamalai, Tamil Parayana, Ribhu Gita and more — plus live radio.</p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-forest">
              Open the audio library <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* ── Life of Bhagavan ─────────────────────────────────────────── */}
      <LifeRail
        pages={bhagavan.pages.slice(1).map((p) => ({
          ...p,
          image:
            p.href === "/bhagavan/life-in-pictures"
              ? "/media/site/photoset/Sri-Ramana-Maharshi-Photo-Galleries/CAV_32_33_ac_from-glass-plate_sitting-on-stone-at-mango-tree-cave_first-photo.jpg"
              : (firstImage(p.href) ?? "/media/portraits/ramana-seated.jpg"),
        }))}
      />

      {/* ── Teaching ─────────────────────────────────────────────────── */}
      <section aria-labelledby="teach-title" className="relative isolate mt-24 overflow-hidden bg-forest-deep text-on-dark">
        <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
          <div className="relative mx-auto aspect-square w-full max-w-[26rem] overflow-hidden rounded-full border-[6px] border-forest ring-1 ring-gold/60">
            <Image src="/media/portraits/ramana-seated.jpg" alt="Sri Ramana Maharshi seated cross-legged on a couch" fill sizes="(min-width:1024px) 30vw, 80vw" className="object-cover object-[50%_20%]" />
          </div>
          <div>
            <p className="caps text-[0.85rem] tracking-[0.24em] text-gold-light">The Teaching</p>
            <h2 id="teach-title" className="caps mt-4 text-[1.9rem] leading-tight text-white sm:text-[3rem]">
              Who am I?
            </h2>
            <blockquote className="mt-6 border-l-2 border-gold pl-6 font-serif text-[1.5rem] italic leading-relaxed text-on-dark sm:text-[1.75rem]">
              “The thought ‘who am I?’ will destroy all other thoughts, and like the stick used for stirring the funeral pyre,
              it will itself be burned up in the end. Then there will be Self-realisation.”
            </blockquote>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/teachings/who-am-i" className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-forest-deep hover:bg-mist">
                Read the full teaching <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link href="/teachings" className="inline-flex min-h-13 items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">
                Introduction to the teachings
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Watch / Festivals / Listen ───────────────────────────────── */}
      <HomeTabs />

      {/* ── Arunachala ───────────────────────────────────────────────── */}
      <section aria-labelledby="aru-title" className="relative isolate mt-24 min-h-[34rem] overflow-hidden text-white">
        <Image src={firstImage("/arunachala") ?? "/media/home/maha-kumbhabhishekam-2025.png"} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep/90 via-forest-deep/65 to-forest-deep/10" />
        <div className="container-page flex min-h-[34rem] flex-col justify-center py-20">
          <p className="caps text-[0.85rem] tracking-[0.24em] text-gold-light">Arunachala</p>
          <h2 id="aru-title" className="caps mt-4 max-w-2xl text-[1.9rem] leading-tight sm:text-[3.4rem]">
            The Hill of Wisdom
          </h2>
          <p className="mt-5 max-w-xl font-serif text-[1.4rem] leading-relaxed text-on-dark">
            Bhagavan called Arunachala the spiritual Heart of the world. “In the end everyone must come to Arunachala.”
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/arunachala" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-forest-deep hover:bg-mist">
              The story of Arunachala <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link href="/arunachala/giri-pradakshina" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/50 px-6 font-semibold hover:bg-white/10">
              Walking around the Hill
            </Link>
          </div>
        </div>
      </section>

      {/* ── Explore every section ────────────────────────────────────── */}
      <section aria-labelledby="explore-title" className="container-page mt-24">
        <div className="text-center">
          <p className="caps text-[0.85rem] tracking-[0.24em] text-gold-ink">Explore</p>
          <h2 id="explore-title" className="caps mt-3 text-[1.7rem] text-forest-deep sm:text-[2.8rem]">
            Sri Ramanasramam
          </h2>
          <div aria-hidden className="ornament mx-auto mt-5 max-w-xs">
            <span className="h-2 w-2 rotate-45 bg-current" />
          </div>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <li key={s.key}>
              <Link href={s.href} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-forest-deep text-white">
                <Image src={s.image} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/40 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-6">
                  <span className="caps block text-[1.6rem] tracking-[0.1em]">{s.title}</span>
                  <span className="mt-1 block font-serif text-[1.15rem] italic text-on-dark">{s.strap}</span>
                  <span className="mt-3 block text-sm text-on-dark-muted">{s.pages.length} pages</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
