"use client";

import { useEffect, useMemo, useState } from "react";
import { Mail, MapPin, Phone, Search } from "lucide-react";
import type { Block, Page } from "@/lib/content";
import { Linked } from "@/components/content/Blocks";

type Centre = { name: string; details: string; links: { text: string; href: string }[] };
type Region = { name: string; intro: Block[]; centres: Centre[] };

function titleCase(s: string) {
  return s.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase()).replace(/\(Other Than India\)/i, "(outside India)");
}

function parse(blocks: Block[]) {
  const intro: Block[] = [];
  const regions: Region[] = [];
  for (const b of blocks) {
    if (b.type === "h" && /^[A-Z][A-Z &]{3,}(\s|\(|$)/.test(b.text)) {
      regions.push({ name: titleCase(b.text), intro: [], centres: [] });
    } else if (!regions.length) intro.push(b);
    else if (b.type === "table") {
      for (const row of b.rows) {
        const cells = row.filter((c) => c.text);
        if (!cells.length || /^place$/i.test(cells[0].text)) continue;
        const [first, ...rest] = cells.flatMap((c) => c.text.split("\n")).map((s) => s.trim()).filter(Boolean);
        regions[regions.length - 1].centres.push({
          name: first,
          details: rest.join("\n"),
          links: cells.flatMap((c) => c.links),
        });
      }
    } else regions[regions.length - 1].intro.push(b);
  }
  return { intro, regions };
}

const PHONE = /(\+?\d[\d\s()–-]{6,}\d)/g;
const EMAIL = /([\w.+-]+@[\w-]+\.[\w.]+)/g;

function Details({ text, links }: { text: string; links: Centre["links"] }) {
  return (
    <div className="mt-2 space-y-1 text-[0.98rem] leading-relaxed text-muted">
      {text.split("\n").map((line, i) => {
        const emails = line.match(EMAIL);
        const phones = !emails && /^\s*(\+|\d|[A-Za-z .]+:\s*\+?\d|Tele|Launceston|Ramaa|Shiv|Nataraj|Srinivas|Surendra|[A-Z][\w. ]+–\s*\d)/.test(line) ? line.match(PHONE) : null;
        if (emails) {
          return (
            <p key={i} className="flex items-start gap-2">
              <Mail aria-hidden className="mt-1 h-4 w-4 shrink-0 text-gold-ink" />
              <span>
                {line.replace(EMAIL, "").replace(/Mail\s*:?\s*/i, "").trim()}{" "}
                {emails.map((e) => (
                  <a key={e} href={`mailto:${e.replace(/\.$/, "")}`} className="break-all font-semibold text-forest underline underline-offset-2">
                    {e.replace(/\.$/, "")}
                  </a>
                ))}
              </span>
            </p>
          );
        }
        if (phones) {
          return (
            <p key={i} className="flex items-start gap-2">
              <Phone aria-hidden className="mt-1 h-4 w-4 shrink-0 text-gold-ink" />
              <span>
                {line.split(PHONE).map((part, j) =>
                  j % 2 === 1 ? (
                    <a key={j} href={`tel:${part.replace(/[^\d+]/g, "")}`} className="font-semibold text-forest underline underline-offset-2">
                      {part}
                    </a>
                  ) : (
                    part
                  ),
                )}
              </span>
            </p>
          );
        }
        if (/^https?:|^www\./.test(line)) {
          return (
            <p key={i}>
              <a href={line.startsWith("http") ? line : `https://${line}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline underline-offset-2">
                {line.replace(/^https?:\/\//, "")}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          );
        }
        return (
          <p key={i}>
            <Linked text={line} links={links.filter((l) => !l.href.startsWith("mailto"))} />
          </p>
        );
      })}
    </div>
  );
}

/** Satsangh centres worldwide: filter by region or search by town */
export function Centres({ page }: { page: Page }) {
  const { intro, regions } = useMemo(() => parse(page.blocks), [page.blocks]);
  const [region, setRegion] = useState("All");
  const [q, setQ] = useState("");

  // A town can be passed in the address, e.g. /satsangh/centres?q=chicago (used by Sevaka)
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) setQ(fromUrl);
  }, []);

  const shown = regions
    .filter((r) => region === "All" || r.name === region)
    .map((r) => ({
      ...r,
      centres: r.centres.filter((c) => !q || `${c.name} ${c.details}`.toLowerCase().includes(q.toLowerCase())),
    }))
    .filter((r) => r.centres.length || (!q && r.intro.length));

  const total = regions.reduce((n, r) => n + r.centres.length, 0);
  const introText = intro.filter((b) => b.type === "p") as Extract<Block, { type: "p" }>[];

  return (
    <div>
      <div className="reading">
        {introText.map((p, i) => (
          <p key={i}>
            <Linked text={p.text} links={p.links} />
          </p>
        ))}
      </div>

      <div className="sticky top-[118px] z-10 -mx-2 mt-10 xl:top-[124px] rounded-2xl bg-white/95 px-2 py-3 backdrop-blur">
        <label className="relative block">
          <span className="sr-only">Search centres by town, country or name</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Search ${total} centres by town, country or name`}
            className="h-14 w-full rounded-full border-2 border-line bg-white pl-12 pr-5 text-[1.05rem] outline-none focus:border-forest"
          />
        </label>
        <div role="group" aria-label="Filter by region" className="mt-3 flex flex-wrap gap-2">
          {["All", ...regions.map((r) => r.name)].map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={region === r}
              onClick={() => setRegion(r)}
              className={`min-h-10 rounded-full px-4 text-[0.92rem] font-semibold transition-colors ${
                region === r ? "bg-forest text-white" : "bg-paper text-forest-deep ring-1 ring-line hover:bg-mist"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.reduce((n, r) => n + r.centres.length, 0)} centres shown
      </p>

      {shown.map((r) => (
        <section key={r.name} aria-labelledby={`r-${r.name}`} className="mt-12">
          <h2 id={`r-${r.name}`} className="caps flex items-center gap-3 text-[1.35rem] tracking-[0.12em] text-forest-deep">
            <MapPin aria-hidden className="h-5 w-5 text-gold-ink" />
            {r.name}
            <span className="font-sans text-sm normal-case tracking-normal text-muted">({r.centres.length})</span>
          </h2>
          {r.name === "India" && !q && r.intro.length > 0 && (
            <div className="mt-5 rounded-2xl border-l-4 border-gold bg-ivory p-5 text-[1rem] leading-relaxed">
              <p className="font-semibold text-forest-deep">New: Ramanalayam, T. Nagar, Chennai</p>
              {r.intro
                .filter((b): b is Extract<Block, { type: "p" }> => b.type === "p")
                .map((b, i) => (
                  <p key={i} className="mt-2 whitespace-pre-line text-muted">
                    {b.text.replace("Serios", "Serious")}
                  </p>
                ))}
            </div>
          )}
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {r.centres.map((c, i) => (
              <li key={i} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="font-serif text-[1.25rem] font-semibold leading-snug text-forest-deep">{c.name}</h3>
                <Details text={c.details} links={c.links} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {shown.length === 0 && <p className="mt-10 text-muted">No centres match “{q}”.</p>}
    </div>
  );
}
