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

/** Render text, turning the first occurrence of each link's text into a link */
export function Linked({ text, links }: { text: string; links?: InlineLink[] }) {
  if (!links?.length) return <>{text}</>;
  // Merge fragments that point at the same href (the old site split link text)
  const merged: InlineLink[] = [];
  for (const l of links) {
    const prev = merged[merged.length - 1];
    if (prev && prev.href === l.href && text.includes(prev.text + l.text)) prev.text += l.text;
    else if (prev && prev.href === l.href && text.includes(`${prev.text} ${l.text}`)) prev.text += ` ${l.text}`;
    else merged.push({ ...l });
  }
  const parts: React.ReactNode[] = [];
  let rest = text;
  let key = 0;
  for (const l of merged) {
    const i = rest.indexOf(l.text);
    if (i < 0) continue;
    if (i > 0) parts.push(rest.slice(0, i));
    parts.push(
      <SmartLink key={key++} href={l.href}>
        {l.text}
      </SmartLink>,
    );
    rest = rest.slice(i + l.text.length);
  }
  parts.push(rest);
  return <>{parts}</>;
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

export function Blocks({ blocks }: { blocks: Block[] }) {
  let firstFigure = true;
  return (
    <div className="reading">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            if (isShout(b.text)) return <h3 key={i}>{titleCase(b.text)}</h3>;
            return (
              <p key={i} className={b.lead ? "lead" : undefined}>
                <Linked text={b.text} links={b.links} />
              </p>
            );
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
                {b.cite && <footer className="mt-3 text-base not-italic text-gold-ink">— {b.cite}</footer>}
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
                            <Linked text={c.text} links={c.links} />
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
