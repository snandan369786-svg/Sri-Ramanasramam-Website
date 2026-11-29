"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Languages, Mail, Phone, Search } from "lucide-react";
import { LogoMark } from "@/components/layout/LogoMark";
import { AccessibilityMenu } from "@/components/layout/AccessibilityMenu";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { sections } from "@/content/nav";
import { dispensary, site } from "@/content/site";
import { ENGLISH_OF, TAMIL_OF } from "@/content/languages";

/** Quiet, matching buttons for the top strip (44px tall tap area) */
const STRIP_BUTTON =
  "inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-[0.88rem] font-semibold text-on-dark/90 transition-colors hover:bg-white/10 hover:text-white";

const left = sections.slice(0, 4);
const right = sections.slice(4);

/**
 * HEADER — no menu button: the six sections are always visible in a centred
 * tab bar.
 *  - Wide screens: sections either side of a centred medallion.
 *  - Tablets and phones: centred logo, with the tab bar beneath it
 *    (scrolls sideways on narrow screens; the current section is kept in view).
 * Search and accessibility settings live in the top strip.
 */
export function Header() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const tabsRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ctrl/⌘ K or "/" opens search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
    // Keep the current section's tab in view on small screens
    const active = tabsRef.current?.querySelector<HTMLElement>("[aria-current]");
    const bar = tabsRef.current?.parentElement;
    if (active && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2, behavior: "auto" });
    }
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const Tab = ({ s, compact = false }: { s: (typeof sections)[number]; compact?: boolean }) => {
    const on = isActive(s.href);
    return (
      <li className="shrink-0">
        <Link
          href={s.href}
          aria-current={on ? "true" : undefined}
          className={`caps relative inline-flex min-h-12 items-center tracking-[0.14em] transition-colors ${
            compact ? "px-3.5 text-[0.8rem]" : "px-3 text-[0.82rem] 2xl:px-4"
          } ${on ? "text-forest-deep" : "text-muted hover:text-forest-deep"}`}
        >
          {s.title}
          <span
            aria-hidden
            className={`absolute bottom-1.5 h-[2px] origin-center rounded-full bg-gold transition-transform duration-300 ${
              compact ? "inset-x-3.5" : "inset-x-3 2xl:inset-x-4"
            } ${on ? "scale-x-100" : "scale-x-0"}`}
          />
        </Link>
      </li>
    );
  };

  /** The Dispensary has its own website: clicking the tab goes straight there */
  const DispensaryTab = ({ compact = false }: { compact?: boolean }) => (
    <li className="shrink-0">
      <a
        href={dispensary.href}
        className={`caps relative inline-flex min-h-12 items-center tracking-[0.14em] text-muted transition-colors hover:text-forest-deep ${
          compact ? "px-3.5 text-[0.8rem]" : "px-3 text-[0.82rem] 2xl:px-4"
        }`}
      >
        {dispensary.title}
        <span className="sr-only"> (Sri Ramanasramam Dispensary website)</span>
      </a>
    </li>
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-forest-deep focus:shadow-xl"
      >
        Skip to main content
      </a>

      {/* Top strip: contact · mantra · search and accessibility */}
      <div className="bg-forest-deep text-on-dark">
        <div className="container-page grid min-h-12 grid-cols-[1fr_auto] items-center gap-3 xl:grid-cols-[1fr_auto_1fr]">
          <ul className="flex items-center text-[0.88rem] text-on-dark/90">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-1 hover:text-white hover:underline sm:px-2">
                <Mail aria-hidden className="h-[15px] w-[15px] text-gold-light" />
                <span className="hidden sm:inline">{site.email}</span>
                <span className="sr-only sm:hidden">Email the Ashram</span>
              </a>
            </li>
            <li aria-hidden className="mx-1 hidden h-4 w-px bg-white/20 sm:block" />
            <li>
              <a href={site.phone.href} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-1 hover:text-white hover:underline sm:px-2">
                <Phone aria-hidden className="h-[15px] w-[15px] text-gold-light" />
                <span className="hidden sm:inline">{site.phone.display}</span>
                <span className="sr-only sm:hidden">Call the Ashram</span>
              </a>
            </li>
          </ul>

          <p className="caps hidden whitespace-nowrap text-center text-[0.7rem] tracking-[0.24em] text-gold-light xl:block">
            {site.mantra}
          </p>

          <div className="flex items-center justify-end">
            {pathname === "/ta" || pathname.startsWith("/ta/") ? (
              <Link href={ENGLISH_OF[pathname] ?? "/"} lang="en" hrefLang="en" className={STRIP_BUTTON}>
                <Languages aria-hidden className="h-[16px] w-[16px] text-gold-light" />
                English
              </Link>
            ) : (
              <Link href={TAMIL_OF[pathname] ?? "/ta"} lang="ta" hrefLang="ta" className={STRIP_BUTTON}>
                <Languages aria-hidden className="h-[16px] w-[16px] text-gold-light" />
                தமிழ்
                <span className="sr-only" lang="en"> (Tamil{TAMIL_OF[pathname] ? " version of this page" : " pages"})</span>
              </Link>
            )}
            <span aria-hidden className="mx-1 h-4 w-px bg-white/20" />
            <button type="button" onClick={() => setSearchOpen(true)} aria-haspopup="dialog" className={STRIP_BUTTON}>
              <Search aria-hidden className="h-[16px] w-[16px] text-gold-light" />
              <span className="hidden min-[420px]:inline">Search</span>
              <span className="sr-only min-[420px]:hidden">Search the site</span>
            </button>
            <span aria-hidden className="mx-1 h-4 w-px bg-white/20" />
            <AccessibilityMenu buttonClassName={STRIP_BUTTON} />
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow ${
          scrolled ? "border-line shadow-[0_6px_24px_-12px_rgba(18,58,39,0.25)]" : "border-transparent"
        }`}
      >
        {/* Wide screens: sections either side of a centred medallion */}
        <nav aria-label="Main" className="header-wide container-page hidden h-[76px] items-center justify-center xl:flex">
          <ul className="flex flex-1 items-center justify-end">
            {left.map((s) => (
              <Tab key={s.key} s={s} />
            ))}
          </ul>
          <Link href="/" className="group relative mx-6 flex flex-col items-center 2xl:mx-10">
            <LogoMark
              className="-mb-12 h-[116px] border-4 border-white shadow-[0_10px_30px_-10px_rgba(18,58,39,0.45)] transition-transform group-hover:scale-[1.03]"
              ring="ring-1 ring-gold/60"
              sizes="96px"
              priority
            />
            <span className="sr-only">Sri Ramanasramam — home</span>
          </Link>
          <ul className="flex flex-1 items-center justify-start">
            {right.map((s) => (
              <Tab key={s.key} s={s} />
            ))}
            <DispensaryTab />
          </ul>
        </nav>

        {/* Tablets and phones: centred logo, tab bar beneath */}
        <div className="header-compact xl:hidden">
          <div className="container-page flex h-16 items-center justify-center">
            <Link href="/" className="flex items-center gap-3 text-forest-deep">
              <LogoMark className="h-[50px]" sizes="44px" priority />
              <span className="caps text-[18px] font-semibold tracking-[0.08em] min-[420px]:text-[20px]">Sri Ramanasramam</span>
              <span className="sr-only">— home</span>
            </Link>
          </div>
          <nav aria-label="Main" className="relative border-t border-line/70">
            <div className="no-scrollbar overflow-x-auto">
              <ul ref={tabsRef} className="mx-auto flex w-max items-center px-3">
                {sections.map((s) => (
                  <Tab key={s.key} s={s} compact />
                ))}
                <DispensaryTab compact />
              </ul>
            </div>
            {/* Soft edges hint that the bar scrolls on narrow screens */}
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white to-transparent md:hidden" />
            <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white to-transparent md:hidden" />
          </nav>
        </div>
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
