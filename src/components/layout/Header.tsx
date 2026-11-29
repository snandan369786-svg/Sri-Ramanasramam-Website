"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mail, Phone, Search } from "lucide-react";
import { LogoMark } from "@/components/layout/LogoMark";
import { AccessibilityMenu } from "@/components/layout/AccessibilityMenu";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { sections } from "@/content/nav";
import { dispensary, site } from "@/content/site";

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

      {/* Top strip: contact, search, accessibility */}
      <div className="bg-forest-deep text-on-dark">
        <div className="container-page flex min-h-12 items-center justify-between gap-2 py-1">
          <ul className="flex items-center gap-x-1 text-[0.92rem] sm:gap-x-5">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 hover:underline">
                <Mail aria-hidden className="h-4 w-4 text-gold-light" />
                <span className="hidden sm:inline">{site.email}</span>
                <span className="sr-only sm:hidden">Email the Ashram</span>
              </a>
            </li>
            <li>
              <a href={site.phone.href} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 hover:underline">
                <Phone aria-hidden className="h-4 w-4 text-gold-light" />
                <span className="hidden sm:inline">{site.phone.display}</span>
                <span className="sr-only sm:hidden">Call the Ashram</span>
              </a>
            </li>
          </ul>
          <p className="caps hidden text-[0.72rem] tracking-[0.2em] text-gold-light lg:block">{site.mantra}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-haspopup="dialog"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-3.5 text-[0.95rem] font-semibold text-on-dark ring-1 ring-white/25 transition-colors hover:bg-white/20 sm:px-4"
            >
              <Search aria-hidden className="h-[18px] w-[18px]" />
              <span className="hidden min-[420px]:inline">Search</span>
              <span className="sr-only min-[420px]:hidden">Search the site</span>
              <kbd className="hidden rounded border border-white/30 px-1.5 text-xs font-normal text-on-dark-muted xl:inline">/</kbd>
            </button>
            <AccessibilityMenu />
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
