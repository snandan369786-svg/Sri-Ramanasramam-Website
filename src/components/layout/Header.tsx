"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Menu, Phone, Search } from "lucide-react";
import { sections } from "@/content/nav";
import { site } from "@/content/site";
import { AccessibilityMenu } from "@/components/layout/AccessibilityMenu";
import { FullMenu } from "@/components/layout/FullMenu";
import { SearchDialog } from "@/components/layout/SearchDialog";

const left = sections.slice(0, 3);
const right = sections.slice(3);

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  // Close overlays on navigation
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const SectionLink = ({ s }: { s: (typeof sections)[number] }) => (
    <li>
      <Link
        href={s.href}
        aria-current={isActive(s.href) ? "true" : undefined}
        className={`caps relative inline-flex min-h-11 items-center px-3 text-[0.82rem] tracking-[0.14em] transition-colors 2xl:px-4 ${
          isActive(s.href) ? "text-forest-deep" : "text-muted hover:text-forest-deep"
        }`}
      >
        {s.title}
        <span
          aria-hidden
          className={`absolute inset-x-3 bottom-1 h-px origin-center bg-gold transition-transform duration-300 2xl:inset-x-4 ${isActive(s.href) ? "scale-x-100" : "scale-x-0"}`}
        />
      </Link>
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

      {/* Utility bar */}
      <div className="bg-forest-deep text-on-dark">
        <div className="container-page flex min-h-12 items-center justify-between gap-3 py-1">
          <ul className="flex flex-wrap items-center gap-x-6 text-[0.92rem]">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-2 hover:underline">
                <Mail aria-hidden className="h-4 w-4 text-gold-light" />
                <span className="hidden sm:inline">{site.email}</span>
                <span className="sm:hidden">Email</span>
              </a>
            </li>
            <li>
              <a href={site.phone.href} className="inline-flex min-h-11 items-center gap-2 hover:underline">
                <Phone aria-hidden className="h-4 w-4 text-gold-light" />
                <span className="hidden sm:inline">{site.phone.display}</span>
                <span className="sm:hidden">Call</span>
              </a>
            </li>
          </ul>
          <div className="flex items-center gap-2">
            <p className="caps mr-3 hidden text-[0.72rem] tracking-[0.2em] text-gold-light lg:block">{site.mantra}</p>
            <AccessibilityMenu />
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow ${scrolled ? "border-line shadow-[0_6px_24px_-12px_rgba(18,58,39,0.25)]" : "border-transparent"}`}
      >
        <div className="container-page relative flex h-[76px] items-center justify-between gap-3">
          {/* Wordmark */}
          <Link href="/" className="brand-compact group flex min-w-0 items-center gap-3 text-forest-deep xl:hidden">
            <span className="relative block h-[40px] w-[40px] shrink-0 overflow-hidden rounded-full ring-2 ring-gold/70 ring-offset-2 min-[420px]:h-[46px] min-[420px]:w-[46px]">
              <Image src="/media/portraits/ramana-mark.png" alt="" fill sizes="46px" className="object-cover" priority />
            </span>
            <span className="caps flex flex-col text-[14px] font-semibold leading-[1.1] tracking-[0.04em] min-[420px]:block min-[420px]:text-[19px] min-[420px]:tracking-[0.08em]">
              <span className="text-[11px] tracking-[0.3em] text-gold-ink min-[420px]:text-[19px] min-[420px]:tracking-[0.08em] min-[420px]:text-forest-deep">Sri </span>
              <span>Ramanasramam</span>
            </span>
            <span className="sr-only">— home</span>
          </Link>

          {/* Desktop: sections either side of a centred medallion */}
          <nav aria-label="Main" className="nav-desktop hidden flex-1 items-center justify-center xl:flex">
            <ul className="flex flex-1 items-center justify-end">
              {left.map((s) => (
                <SectionLink key={s.key} s={s} />
              ))}
            </ul>
            <Link href="/" className="group relative mx-6 flex flex-col items-center 2xl:mx-10">
              <span className="relative -mb-9 block h-[92px] w-[92px] overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_10px_30px_-10px_rgba(18,58,39,0.45)] ring-1 ring-gold/60 transition-transform group-hover:scale-[1.03]">
                <Image src="/media/portraits/ramana-mark.png" alt="" fill sizes="92px" className="object-cover" priority />
              </span>
              <span className="sr-only">Sri Ramanasramam — home</span>
            </Link>
            <ul className="flex flex-1 items-center justify-start">
              {right.map((s) => (
                <SectionLink key={s.key} s={s} />
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-haspopup="dialog"
              className="inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full px-2 text-forest-deep hover:bg-mist sm:px-4"
            >
              <Search aria-hidden className="h-5 w-5" />
              <span className="hidden text-[0.95rem] font-semibold md:inline">Search</span>
              <kbd className="hidden rounded border border-line px-1.5 text-xs text-muted 2xl:inline">/</kbd>
              <span className="sr-only md:hidden">Search the site</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              className="nav-toggle inline-flex h-12 items-center gap-1.5 rounded-full border border-forest/25 px-3 text-[15px] font-semibold text-forest-deep hover:bg-mist min-[420px]:gap-2 min-[420px]:px-4 min-[420px]:text-[16px]"
            >
              <Menu aria-hidden className="h-5 w-5" />
              Menu
            </button>
          </div>
        </div>
      </header>

      <FullMenu open={menuOpen} onClose={() => setMenuOpen(false)} onSearch={() => { setMenuOpen(false); setSearchOpen(true); }} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
