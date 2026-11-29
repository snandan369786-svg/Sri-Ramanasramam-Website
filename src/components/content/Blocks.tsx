import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import type { Block, InlineLink } from "@/lib/content";
import { AudioPlaylist } from "@/components/media/AudioPlaylist";
import { VideoPlaylist } from "@/components/media/VideoPlaylist";
import { MapEmbed } from "@/components/media/MapEmbed";
import { RadioPlayer } from "@/components/media/RadioPlayer";
import { EmbeddedApp } from "@/components/media/EmbeddedApp";
import { StreetView } from "@/components/media/StreetView";

/* ── Links ─────────────────────────────────────────────────────────────── */

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}
export function isFile(href: string) {
  return /\.(pdf|mp3|zip|docx?|epub|mobi|brf)(\?|$)/i.test(href);
}

export function SmartLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (href.startsWith("/") && !isFile(href)) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const newTab = isExternal(href);
  return (
    <a
      href={href}
      className={className}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {newTab && (
        <span className="sr-only">
          {isFile(href) ? " (opens the file in a new tab)" : " (opens in a new tab)"}
        </span>
      )}
    </a>
  );
}

/* ── Inline text with links ────────────────────────────────────────────
   The old site split many links across fragments ("P" + "hoto Galleries")
   and printed raw web addresses. This renders them as clean, whole links. */

const URL_RE = /(https?:\/\/[^\s)]+|www\.[a-z0-9-]+\.[a-z.]{2,}[^\s)]*)/gi;
const isWordChar = (c: string | undefined) => !!c && /[\p{L}\p{N}]/u.test(c);

/** A readable label for a web address */
export function urlLabel(url: string) {
  try {
    const u = new URL(url.startsWith("http") ? url : `https://${url}`);
    if (u.hostname.includes("play.google.com")) return "Google Play";
    if (u.hostname.includes("apps.apple.com")) return "App Store";
    if (u.hostname.includes("youtube.com")) return "YouTube";
    if (u.hostname.includes("facebook.com")) return "Facebook";
    return u.hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** The old site's own address is mentioned in text but must not send visitors back there */
const isOldSiteRoot = (url: string) => /^(https?:\/\/)?(www\.)?gururamana\.org\/?$/i.test(url.replace(/[.,]$/, ""));

type Span = { start: number; end: number; href: string };

function findSpans(text: string, links: InlineLink[]): Span[] {
  const spans: Span[] = [];
  let from = 0;
  for (const l of links) {
    let i = text.indexOf(l.text, from);
    if (i < 0) i = text.indexOf(l.text);
    if (i < 0) continue;
    spans.push({ start: i, end: i + l.text.length, href: l.href });
    from = i + l.text.length;
  }
  spans.sort((a, b) => a.start - b.start);
  // Join fragments of the same link that sit close together
  const joined: Span[] = [];
  for (const sp of spans) {
    const prev = joined[joined.length - 1];
    if (prev && prev.href === sp.href && sp.start - prev.end <= 12 && !/[.;:!?\n]/.test(text.slice(prev.end, sp.start))) {
      prev.end = Math.max(prev.end, sp.end);
    } else if (!prev || sp.start >= prev.end) joined.push({ ...sp });
  }
  // Widen each link to whole words
  for (const sp of joined) {
    while (sp.start > 0 && isWordChar(text[sp.start - 1]) && isWordChar(text[sp.start])) sp.start--;
    while (sp.end < text.length && isWordChar(text[sp.end]) && isWordChar(text[sp.end - 1])) sp.end++;
  }
  return joined;
}

/** Plain text with raw web addresses turned into readable links */
function AutoLinked({ text }: { text: string }) {
  const parts = text.split(URL_RE);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part;
        const trail = part.match(/[.,;:]+$/)?.[0] ?? "";
        const url = trail ? part.slice(0, -trail.length) : part;
        if (isOldSiteRoot(url)) return <span key={i}>gururamana.org{trail}</span>;
        const href = url.startsWith("http") ? url : `https://${url}`;
        return (
          <span key={i}>
            <SmartLink href={href}>{urlLabel(url)}</SmartLink>
            {trail}
          </span>
        );
      })}
    </>
  );
}

/** Render text with its links */
export function Linked({ text, links, transform }: { text: string; links?: InlineLink[]; transform?: (s: string) => string }) {
  const tf = transform ?? ((x: string) => x);
  const spans = links?.length ? findSpans(text, links) : [];
  const parts: React.ReactNode[] = [];
  let pos = 0;
  spans.forEach((sp, k) => {
    if (sp.start > pos) parts.push(<AutoLinked key={`t${k}`} text={tf(text.slice(pos, sp.start))} />);
    const label = text.slice(sp.start, sp.end);
    const shown = /^(https?:\/\/|www\.)/i.test(label) ? urlLabel(label) : tf(label);
    parts.push(
      <SmartLink key={`l${k}`} href={sp.href}>
        {shown}
      </SmartLink>,
    );
    pos = sp.end;
  });
  if (pos < text.length) parts.push(<AutoLinked key="end" text={tf(text.slice(pos))} />);
  return <>{parts}</>;
}

/* ── App store links → badges ──────────────────────────────────────────── */

const STORE_RE = /(https?:\/\/(?:play\.google\.com|apps\.apple\.com)\/\S+)/g;

/** Pull app-store addresses (and their "Android/iPhone App Link" labels) out of a paragraph */
function splitStores(text: string) {
  const stores = text.match(STORE_RE) ?? [];
  if (!stores.length) return null;
  const rest = text
    .replace(STORE_RE, "")
    .replace(/\b(android|iphone|ios)\s+app\s+link\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return { rest, stores };
}

export function StoreBadges({ urls }: { urls: string[] }) {
  return (
    <span className="not-prose mt-3 flex flex-wrap gap-3">
      {urls.map((u) => {
        const apple = u.includes("apps.apple.com");
        return (
          <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="btn inline-block rounded-lg">
            <Image
              src={apple ? "/media/badges/app-store.png" : "/media/badges/google-play.png"}
              alt={apple ? "Download on the App Store (opens in a new tab)" : "Get it on Google Play (opens in a new tab)"}
              width={168}
              height={56}
              className="h-14 w-auto"
            />
          </a>
        );
      })}
    </span>
  );
}

/** Title-case a fragment without trimming its edges (used mid-sentence) */
function titleCaseKeepSpaces(t: string) {
  return t.toLowerCase().replace(/(^|[\s\-–(])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
}

const SMALL = new Set(["a", "an", "and", "at", "by", "for", "in", "of", "on", "or", "the", "to", "with"]);
function isShout(t: string) {
  return t.length < 70 && /[A-Z]{3}/.test(t) && t === t.toUpperCase() && !/\d{3}/.test(t);
}
function titleCase(t: string) {
  return t
    .toLowerCase()
    .split(" ")
    .map((w, i) => (i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ")
    .replace(/\bSri\b|\bsri\b/g, "Sri");
}

/* ── Blocks ────────────────────────────────────────────────────────────── */

function Paragraphs({ text }: { text: string }) {
  const paras = text.split(/\n{2,}|\n/).filter(Boolean);
  return (
    <>
      {paras.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}

function Figure({ b, priority }: { b: Extract<Block, { type: "figure" }>; priority?: boolean }) {
  const img = (
    <Image
      src={b.src}
      alt={b.alt || b.caption || ""}
      width={1200}
      height={800}
      priority={priority}
      sizes="(min-width: 1024px) 720px, 92vw"
      className="h-auto w-full rounded-2xl bg-mist object-cover"
    />
  );
  return (
    <figure className="my-10">
      {b.href ? <SmartLink href={b.href}>{img}</SmartLink> : img}
      {b.caption && (
        <figcaption className="mt-3 text-center font-serif text-[1.08rem] italic text-muted">
          {b.caption}
        </figcaption>
      )}
    </figure>
  );
}

function FileLink({ text, href }: { text: string; href: string }) {
  const file = isFile(href);
  return (
    <p>
      <SmartLink
        href={href}
        className="btn inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 border-forest/25 bg-white px-5 font-semibold text-forest-deep no-underline transition-colors hover:border-forest hover:bg-mist"
      >
        {file ? <Download aria-hidden className="h-5 w-5 text-gold-ink" /> : isExternal(href) ? <ArrowUpRight aria-hidden className="h-5 w-5 text-gold-ink" /> : <FileText aria-hidden className="h-5 w-5 text-gold-ink" />}
        {text}
      </SmartLink>
    </p>
  );
}

/** A short paragraph that is nothing but an app-store link ("For Android") */
function isStoreOnly(b: Block) {
  return (
    b.type === "p" &&
    b.text.length < 40 &&
    b.links.length > 0 &&
    b.links.every((l) => /play\.google\.com|apps\.apple\.com/.test(l.href))
  );
}

/** Runs of store-only paragraphs become a single row of App Store / Google Play badges */
function groupStoreLinks(blocks: Block[]): (Block | { type: "stores"; urls: string[] })[] {
  const out: (Block | { type: "stores"; urls: string[] })[] = [];
  for (const b of blocks) {
    if (isStoreOnly(b) && b.type === "p") {
      const last = out[out.length - 1];
      const urls = b.links.map((l) => l.href);
      if (last && last.type === "stores") urls.forEach((u) => !last.urls.includes(u) && last.urls.push(u));
      else out.push({ type: "stores", urls });
    } else out.push(b);
  }
  return out;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  let firstFigure = true;
  return (
    <div className="reading">
      {groupStoreLinks(blocks).map((b, i) => {
        if (b.type === "stores") return <StoreBadges key={i} urls={b.urls} />;
        switch (b.type) {
          case "p": {
            if (isShout(b.text)) return <h3 key={i}>{titleCase(b.text)}</h3>;
            const st = splitStores(b.text);
            if (st) {
              const links = b.links.filter((l) => !/play\.google|apps\.apple/.test(l.href));
              return (
                <div key={i}>
                  {st.rest && (
                    <p>
                      <Linked text={st.rest} links={links} />
                    </p>
                  )}
                  <StoreBadges urls={st.stores} />
                </div>
              );
            }
            return (
              <p key={i} className={b.lead ? "lead" : undefined}>
                <Linked text={b.text} links={b.links} />
              </p>
            );
          }
          case "h": {
            const t = isShout(b.text) ? titleCase(b.text) : b.text;
            return b.level === 2 ? <h2 key={i}>{t}</h2> : <h3 key={i}>{t}</h3>;
          }
          case "quote":
            return (
              <blockquote
                key={i}
                className="relative my-10 rounded-r-2xl border-l-4 border-gold bg-ivory py-6 pl-7 pr-6 font-serif text-[1.3rem] leading-[1.65] text-forest-deep sm:pl-9 sm:text-[1.4rem]"
              >
                <span aria-hidden className="absolute -top-3 left-5 font-serif text-6xl leading-none text-gold/60">
                  “
                </span>
                <div className="space-y-4 italic">
                  <Paragraphs text={b.text} />
                </div>
                {b.cite && (
                  <footer className="mt-5 border-t border-gold/30 pt-4 font-sans text-base not-italic">
                    <cite className="not-italic">
                      <span className="font-semibold text-forest-deep">— {b.cite.split(",")[0]}</span>
                      {b.cite.includes(",") && <span className="block pl-4 text-[0.95rem] text-muted">{b.cite.slice(b.cite.indexOf(",") + 1).trim()}</span>}
                    </cite>
                  </footer>
                )}
              </blockquote>
            );
          case "dialogue":
            return (
              <dl key={i} className="my-8 space-y-4 rounded-2xl border border-line bg-paper p-5 sm:p-7">
                {b.lines.map((l, j) => {
                  const sage = /bhagavan|maharshi/i.test(l.speaker);
                  return (
                    <div key={j} className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                      <dt className={`text-[0.8rem] font-semibold uppercase tracking-[0.14em] sm:pt-1.5 ${sage ? "text-forest" : "text-gold-ink"}`}>
                        {l.speaker}
                      </dt>
                      <dd className={sage ? "font-serif text-[1.25rem] leading-[1.6] text-forest-deep" : "text-ink"}>{l.text}</dd>
                    </div>
                  );
                })}
              </dl>
            );
          case "list":
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Linked text={it.text} links={it.links} />
                  </li>
                ))}
              </ul>
            );
          case "figure": {
            const pri = firstFigure;
            firstFigure = false;
            return <Figure key={i} b={b} priority={pri} />;
          }
          case "audio":
            return <AudioPlaylist key={i} tracks={b.tracks} />;
          case "video":
            return <VideoPlaylist key={i} videoId={b.id} />;
          case "video-playlist":
            return <VideoPlaylist key={i} list={b.list} />;
          case "table":
            return (
              <div key={i} className="my-8 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full text-left text-[1rem]">
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-b border-line last:border-0 odd:bg-paper">
                        {r.map((c, k) => (
                          <td key={k} className="whitespace-pre-line px-4 py-3 align-top">
                            <Linked text={c.text} links={c.links} transform={isShout(c.text) ? titleCaseKeepSpaces : undefined} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "link":
            return <FileLink key={i} text={b.text} href={b.href} />;
          case "map":
            return <MapEmbed key={i} />;
          case "streetview":
            return <StreetView key={i} src={b.src} caption={b.caption} />;
          case "radio":
            return <RadioPlayer key={i} />;
          case "external-app":
            return <EmbeddedApp key={i} src={b.src} kind={b.kind} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
