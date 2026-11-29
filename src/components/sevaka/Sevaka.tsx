"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, RotateCcw, SendHorizontal, X } from "lucide-react";
import { sevakaIntro, sevakaNote, suggestions } from "@/content/sevaka";
import { loadIndex } from "@/lib/search";
import { reply, type SevakaReply } from "@/lib/sevaka";

type Msg = { from: "you" } & { text: string } | ({ from: "sevaka" } & SevakaReply);

/** Sevaka's mark: a small oil lamp (deepam), never Bhagavan's image */
function LampMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-ink ${className}`}>
      <svg viewBox="0 0 24 24" className="h-[60%] w-[60%]" fill="none">
        <path d="M12 3c1.6 2 2.4 3.4 2.4 4.6A2.4 2.4 0 0 1 12 10a2.4 2.4 0 0 1-2.4-2.4C9.6 6.4 10.4 5 12 3Z" fill="#fff7e0" />
        <path d="M4 13h16c-.6 3.6-3.8 6-8 6s-7.4-2.4-8-6Z" fill="#123a27" />
        <path d="M9 21h6" stroke="#123a27" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

function ReplyLink({ href, children }: { href: string; children: React.ReactNode }) {
  const cls =
    "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-forest/25 bg-white px-3.5 text-[0.92rem] font-semibold text-forest-deep hover:border-forest hover:bg-mist";
  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
        {newTab && <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />}
        {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children} <ArrowRight aria-hidden className="h-3.5 w-3.5" />
    </Link>
  );
}

/**
 * SEVAKA — answers visitors' questions using only this website's content.
 * No AI and no outside service: everything runs in the visitor's browser.
 */
export function Sevaka() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [thinking, setThinking] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  // Focus the question box when opened; Escape closes and returns focus
  useEffect(() => {
    if (!open) return;
    loadIndex();
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Keep the newest message in view
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, thinking]);

  const ask = async (q: string) => {
    const question = q.trim();
    if (!question || thinking) return;
    setInput("");
    setMsgs((m) => [...m, { from: "you", text: question }]);
    setThinking(true);
    const index = await loadIndex();
    // A short pause so the reply doesn't appear jarringly
    await new Promise((r) => setTimeout(r, 350));
    setMsgs((m) => [...m, { from: "sevaka", ...reply(question, index) }]);
    setThinking(false);
    inputRef.current?.focus();
  };

  return (
    <div className="no-print">
      {/* Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="sevaka-panel"
        className={`fixed bottom-4 right-4 z-[60] inline-flex min-h-14 items-center gap-2.5 rounded-full bg-forest-deep py-2 pl-2 pr-5 text-[1rem] font-semibold text-white shadow-[0_14px_34px_-12px_rgba(18,58,39,0.75)] ring-1 ring-gold/50 transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:right-6 ${
          open ? "max-sm:hidden" : ""
        }`}
      >
        <LampMark className="h-10 w-10" />
        {open ? "Close Ramana Sevaka" : "Ask Ramana Sevaka"}
      </button>

      {/* Panel */}
      <section
        id="sevaka-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="sevaka-title"
        hidden={!open}
        className="fixed z-[60] flex flex-col overflow-hidden bg-white text-ink shadow-[0_30px_80px_-20px_rgba(18,58,39,0.55)] ring-1 ring-line max-sm:inset-0 sm:bottom-24 sm:right-6 sm:h-[min(40rem,calc(100dvh-8rem))] sm:w-[25rem] sm:rounded-3xl"
      >
        <header className="flex items-center gap-3 bg-forest-deep px-4 py-3.5 text-on-dark">
          <LampMark className="h-11 w-11" />
          <div className="min-w-0 flex-1">
            <h2 id="sevaka-title" className="caps text-[1.15rem] tracking-[0.12em] text-white">
              Ramana Sevaka
            </h2>
            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-[0.82rem] text-on-dark-muted">
              Ask the Ashram
              <span className="rounded-full bg-gold-light px-2 py-[1px] text-[0.68rem] font-bold uppercase tracking-[0.08em] text-forest-deep">
                Not AI
              </span>
            </p>
          </div>
          {msgs.length > 0 && (
            <button
              type="button"
              onClick={() => setMsgs([])}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"
            >
              <RotateCcw aria-hidden className="h-[18px] w-[18px]" />
              <span className="sr-only">Start a new conversation</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              launcherRef.current?.focus();
            }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"
          >
            <X aria-hidden className="h-5 w-5" />
            <span className="sr-only">Close Ramana Sevaka</span>
          </button>
        </header>

        <div ref={logRef} role="log" aria-live="polite" aria-label="Conversation with Ramana Sevaka" className="flex-1 space-y-4 overflow-y-auto bg-paper px-4 py-5">
          {/* Welcome */}
          <div className="flex gap-2.5">
            <LampMark className="mt-0.5 h-8 w-8" />
            <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[0.98rem] leading-relaxed shadow-sm ring-1 ring-line">
              {sevakaIntro}
            </div>
          </div>
          {msgs.length === 0 && (
            <div className="pl-[2.6rem]">
              <p className="eyebrow mb-2 text-[0.7rem] text-gold-ink">You could ask</p>
              <ul className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => ask(s)}
                      className="min-h-10 rounded-full bg-white px-3.5 text-left text-[0.9rem] text-forest-deep ring-1 ring-line hover:bg-mist"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {msgs.map((m, i) =>
            m.from === "you" ? (
              <div key={i} className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-tr-sm bg-forest px-4 py-2.5 text-[0.98rem] leading-relaxed text-white">
                  <span className="sr-only">You asked: </span>
                  {m.text}
                </p>
              </div>
            ) : (
              <div key={i} className="flex gap-2.5">
                <LampMark className="mt-0.5 h-8 w-8" />
                <div className="min-w-0 max-w-[88%] space-y-3">
                  <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[0.98rem] leading-relaxed shadow-sm ring-1 ring-line">
                    <span className="sr-only">Ramana Sevaka: </span>
                    {m.text.split("\n\n").map((p, j) => (
                      <p key={j} className={j ? "mt-2.5" : ""}>
                        {p}
                      </p>
                    ))}
                  </div>
                  {m.links.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                      {m.links.map((l) => (
                        <li key={l.href}>
                          <ReplyLink href={l.href}>{l.label}</ReplyLink>
                        </li>
                      ))}
                    </ul>
                  )}
                  {m.pages.length > 0 && (
                    <div>
                      {m.links.length > 0 && <p className="eyebrow mb-1.5 text-[0.68rem] text-gold-ink">More on this website</p>}
                      <ul className="space-y-2">
                        {m.pages.map((p) => (
                          <li key={p.href}>
                            <Link href={p.href} className="block rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-line hover:bg-mist">
                              <span className="flex items-baseline justify-between gap-2">
                                <span className="font-semibold text-forest-deep">{p.title}</span>
                                {p.section && <span className="eyebrow shrink-0 text-[0.62rem] text-gold-ink">{p.section}</span>}
                              </span>
                              <span className="mt-0.5 line-clamp-2 block text-[0.85rem] leading-snug text-muted">{p.snippet}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ),
          )}
          {thinking && (
            <div className="flex gap-2.5" aria-hidden>
              <LampMark className="h-8 w-8" />
              <span className="inline-flex items-center gap-1 rounded-2xl bg-white px-4 py-3 ring-1 ring-line">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold [animation-delay:300ms]" />
              </span>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="border-t border-line bg-white p-3"
        >
          <div className="flex items-center gap-2">
            <label htmlFor="sevaka-input" className="sr-only">
              Your question
            </label>
            <input
              id="sevaka-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              autoComplete="off"
              className="h-12 min-w-0 flex-1 rounded-full border-2 border-line bg-paper px-4 text-[1rem] outline-none focus:border-forest"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-white hover:bg-forest-deep disabled:opacity-40"
            >
              <SendHorizontal aria-hidden className="h-5 w-5" />
              <span className="sr-only">Ask</span>
            </button>
          </div>
          <p className="mt-2 px-1 text-[0.75rem] leading-snug text-muted">{sevakaNote}</p>
        </form>
      </section>
    </div>
  );
}
