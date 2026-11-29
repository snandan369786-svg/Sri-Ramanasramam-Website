"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Accessibility, RotateCcw, X } from "lucide-react";

type Prefs = {
  text: "standard" | "large" | "larger";
  contrast: "normal" | "high";
  links: "normal" | "underline";
  motion: "normal" | "reduce";
};

const DEFAULTS: Prefs = { text: "standard", contrast: "normal", links: "normal", motion: "normal" };
const KEY = "a11y-prefs";

function apply(prefs: Prefs) {
  const d = document.documentElement;
  (Object.keys(prefs) as (keyof Prefs)[]).forEach((k) => {
    if (prefs[k] === DEFAULTS[k]) d.removeAttribute(`data-${k}`);
    else d.setAttribute(`data-${k}`, prefs[k]);
  });
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {
    /* storage unavailable: settings still apply for this visit */
  }
}

const sizes: { value: Prefs["text"]; label: string; sample: string }[] = [
  { value: "standard", label: "Standard", sample: "text-base" },
  { value: "large", label: "Large", sample: "text-xl" },
  { value: "larger", label: "Larger", sample: "text-2xl" },
];

/**
 * Accessibility settings: text size, high contrast, underlined links and
 * reduced motion. Saved in the visitor's browser and applied before the page
 * paints on later visits (see the script in app/layout.tsx).
 */
export function AccessibilityMenu({ buttonClassName }: { buttonClassName?: string } = {}) {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // Read the preferences the head script already applied
  useEffect(() => {
    const d = document.documentElement;
    setPrefs({
      text: (d.dataset.text as Prefs["text"]) ?? "standard",
      contrast: (d.dataset.contrast as Prefs["contrast"]) ?? "normal",
      links: (d.dataset.links as Prefs["links"]) ?? "normal",
      motion: (d.dataset.motion as Prefs["motion"]) ?? "normal",
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const update = (patch: Partial<Prefs>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    apply(next);
  };

  const toggles: { key: "contrast" | "links" | "motion"; on: string; label: string; hint: string }[] = [
    { key: "contrast", on: "high", label: "High contrast", hint: "Black text, stronger lines and colours" },
    { key: "links", on: "underline", label: "Underline all links", hint: "Makes links easier to spot" },
    { key: "motion", on: "reduce", label: "Reduce motion", hint: "Turns off animations and smooth scrolling" },
  ];

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={buttonClassName ?? "inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-[0.95rem] font-semibold text-on-dark ring-1 ring-white/25 transition-colors hover:bg-white/20"}
      >
        <Accessibility aria-hidden className="h-[17px] w-[17px] text-gold-light" strokeWidth={2} />
        Accessibility
      </button>

      <div
        id={panelId}
        hidden={!open}
        role="region"
        aria-label="Accessibility settings"
        className="fixed inset-x-3 top-16 z-[70] max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[22rem] border border-line bg-white p-5 text-ink shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold text-forest-deep">Accessibility settings</h2>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
            className="-mr-2 -mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full text-muted hover:bg-mist"
          >
            <X aria-hidden className="h-5 w-5" />
            <span className="sr-only">Close accessibility settings</span>
          </button>
        </div>

        <fieldset className="mt-3">
          <legend className="text-[0.95rem] font-semibold text-ink">Text size</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {sizes.map((s) => (
              <label
                key={s.value}
                className="flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-line px-2 py-2 text-center has-[:checked]:border-forest has-[:checked]:bg-mist has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-gold"
              >
                <input
                  type="radio"
                  name="text-size"
                  value={s.value}
                  checked={prefs.text === s.value}
                  onChange={() => update({ text: s.value })}
                  className="sr-only"
                />
                <span aria-hidden className={`font-serif font-bold leading-none text-forest ${s.sample}`}>
                  A
                </span>
                <span className="mt-1 text-sm font-medium">{s.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <ul className="mt-5 space-y-3">
          {toggles.map((t) => {
            const checked = prefs[t.key] === t.on;
            return (
              <li key={t.key}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl p-1">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) =>
                      update({ [t.key]: e.target.checked ? t.on : DEFAULTS[t.key] } as Partial<Prefs>)
                    }
                    className="mt-1 h-6 w-6 shrink-0 accent-forest"
                  />
                  <span>
                    <span className="block font-semibold leading-snug">{t.label}</span>
                    <span className="block text-sm leading-snug text-muted">{t.hint}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => update(DEFAULTS)}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/40 px-4 text-sm font-semibold text-forest hover:border-forest hover:bg-mist"
        >
          <RotateCcw aria-hidden className="h-4 w-4" />
          Reset to default
        </button>
        <p className="mt-3 text-sm text-muted">Your choices are remembered on this device.</p>
      </div>
    </div>
  );
}
