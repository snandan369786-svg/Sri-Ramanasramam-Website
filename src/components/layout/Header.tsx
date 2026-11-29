"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ExternalLink, Mail, Menu, Phone, X } from "lucide-react";
import { bookstore, navGroups, site, type NavItem } from "@/content/site";
import { AccessibilityMenu } from "@/components/layout/AccessibilityMenu";

function ItemLink({ item, className, onClick }: { item: NavItem; className: string; onClick?: () => void }) {
  return (
    <a
      href={item.href}
      className={className}
      onClick={onClick}
      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {item.label}
      {item.external && (
        <>
          <ExternalLink aria-hidden className="ml-1.5 inline h-3.5 w-3.5 opacity-70" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}

export function Header() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Desktop menus: close on Escape (returning focus) and on outside click
  useEffect(() => {
    if (!openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const btn = document.getElementById(`menu-btn-${openGroup}`);
      setOpenGroup(null);
      btn?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openGroup]);

  // Mobile menu: lock page scroll, close on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        document.getElementById("mobile-menu-btn")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setMobileOpen(false);
    setOpenGroup(null);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-forest-deep focus:shadow-xl"
      >
        Skip to main content
      </a>

      {/* Contact and accessibility bar */}
      <div className="bg-forest-deep text-on-dark">
        <div className="container-page flex min-h-14 items-center justify-between gap-3 py-1.5">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.95rem]">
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
          <AccessibilityMenu />
        </div>
      </div>

      {/* Main navigation */}
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
        <nav
          ref={navRef}
          aria-label="Main"
          className="container-page flex h-20 items-center justify-between gap-4"
        >
          <a href="#top" onClick={closeAll} className="flex min-w-0 items-center gap-3 text-forest-deep">
            <span className="relative block h-[46px] w-[46px] shrink-0 overflow-hidden rounded-full ring-2 ring-gold/70 ring-offset-2 sm:h-14 sm:w-14">
              <Image src="/images/ramana-mark.png" alt="" fill sizes="56px" className="object-cover" priority />
            </span>
            {/* Brand name uses fixed sizes on phones so it never collides with the
                Menu button when the visitor chooses larger text */}
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-serif text-[17px] font-bold uppercase leading-[1.05] tracking-[0.03em] min-[400px]:text-[19px] sm:text-[1.45rem] sm:tracking-[0.08em]">
                Sri Ramanasramam
              </span>
              <span className="mt-1.5 hidden text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-gold-ink sm:block">
                {site.mantra}
              </span>
            </span>
            <span className="sr-only">— go to top of page</span>
          </a>

          <ul className="nav-desktop hidden items-center gap-0.5 xl:flex">
            {navGroups.map((g) => {
              const isOpen = openGroup === g.label;
              const id = `menu-${g.label}`;
              return (
                <li
                  key={g.label}
                  className="relative"
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node) && isOpen) setOpenGroup(null);
                  }}
                >
                  <button
                    id={`menu-btn-${g.label}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpenGroup(isOpen ? null : g.label)}
                    className={`inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 text-[1rem] font-medium transition-colors ${
                      isOpen ? "bg-mist text-forest-deep" : "text-ink hover:bg-mist hover:text-forest-deep"
                    }`}
                  >
                    {g.label}
                    <ChevronDown
                      aria-hidden
                      className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <ul
                    id={id}
                    hidden={!isOpen}
                    className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-2xl border border-line bg-white p-2 shadow-xl"
                  >
                    {g.items.map((item) => (
                      <li key={item.href}>
                        <ItemLink
                          item={item}
                          onClick={closeAll}
                          className="flex min-h-11 items-center rounded-xl px-4 py-2 text-[1rem] text-ink hover:bg-mist hover:text-forest-deep"
                        />
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
            <li className="ml-2 hidden 2xl:block">
              <a
                href={bookstore.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 text-[0.98rem] font-semibold text-white transition-colors hover:bg-forest-deep"
              >
                Bookstore
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="nav-toggle inline-flex min-h-[48px] shrink-0 items-center gap-[6px] rounded-full border border-forest/30 px-[12px] text-[16px] font-semibold text-forest-deep hover:bg-mist sm:gap-2 sm:px-4 sm:text-base xl:hidden"
          >
            {mobileOpen ? (
              <X aria-hidden className="h-[20px] w-[20px]" />
            ) : (
              <Menu aria-hidden className="h-[20px] w-[20px]" />
            )}
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          hidden={!mobileOpen}
          className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto border-t border-line bg-white xl:hidden"
        >
          <div className="container-page pb-12 pt-4">
            <ul className="divide-y divide-line border-b border-line">
              {navGroups.map((g) => {
                const isOpen = mobileGroup === g.label;
                return (
                  <li key={g.label}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`m-${g.label}`}
                      onClick={() => setMobileGroup(isOpen ? null : g.label)}
                      className="flex min-h-16 w-full items-center justify-between text-left font-serif text-[1.7rem] font-semibold text-forest-deep"
                    >
                      {g.label}
                      <ChevronDown aria-hidden className={`h-6 w-6 text-gold-ink transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <ul id={`m-${g.label}`} hidden={!isOpen} className="pb-4">
                      {g.items.map((item) => (
                        <li key={item.href}>
                          <ItemLink
                            item={item}
                            onClick={closeAll}
                            className="flex min-h-12 items-center rounded-lg px-3 text-[1.08rem] text-ink hover:bg-mist"
                          />
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <a
              href={bookstore.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex min-h-14 items-center justify-center rounded-full bg-forest text-lg font-semibold text-white"
            >
              Visit the Online Bookstore
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
