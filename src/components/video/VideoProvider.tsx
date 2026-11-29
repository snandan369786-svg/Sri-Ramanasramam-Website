"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ExternalLink, PictureInPicture2, X } from "lucide-react";
import { featuredVideo } from "@/content/site";

/**
 * VIDEO WINDOW
 * Plays the featured video in its own window on top of the page, built on the
 * native <dialog> element so that:
 *  - keyboard focus moves into the window and stays there while it is open,
 *  - Escape, the Close button or a click outside closes it,
 *  - focus returns to the button that opened it,
 *  - the video stops as soon as the window closes.
 * Captions are switched on by default. Visitors can also pop the video out
 * into a separate browser window.
 */

type VideoContextValue = { openVideo: () => void };
const VideoContext = createContext<VideoContextValue | null>(null);

const embedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&cc_load_policy=1&playsinline=1`;

export function VideoProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [popupBlocked, setPopupBlocked] = useState(false);

  const openVideo = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    setPopupBlocked(false);
    setPlaying(true);
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
  }, []);

  const closeVideo = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // Runs however the dialog was closed (button, Escape key, backdrop click)
  const handleClose = useCallback(() => {
    setPlaying(false); // unloading the iframe stops playback
    document.documentElement.style.overflow = "";
    openerRef.current?.focus();
  }, []);

  useEffect(() => () => void (document.documentElement.style.overflow = ""), []);

  const popOut = () => {
    const w = Math.min(1100, window.screen.availWidth - 80);
    const h = Math.round((w * 9) / 16);
    const win = window.open(
      embedUrl(featuredVideo.id),
      "sri-ramanasramam-video",
      `popup=yes,width=${w},height=${h},left=40,top=60`,
    );
    if (!win) {
      setPopupBlocked(true);
      return;
    }
    closeVideo();
  };

  return (
    <VideoContext.Provider value={{ openVideo }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby="video-dialog-title"
        aria-describedby="video-dialog-desc"
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeVideo();
        }}
        className="m-auto w-[calc(100%-1.5rem)] max-w-[1100px] max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl bg-transparent p-0 text-on-dark"
      >
        <div className="dialog-panel overflow-hidden rounded-2xl bg-forest-deep ring-1 ring-white/15">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
            <div className="min-w-0">
              <p className="eyebrow text-gold-light">Now playing</p>
              <h2
                id="video-dialog-title"
                className="display mt-1 truncate text-2xl text-on-dark sm:text-[1.9rem]"
              >
                {featuredVideo.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeVideo}
              autoFocus
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-white px-5 text-base font-semibold text-forest-deep transition-colors hover:bg-mist"
            >
              <X aria-hidden className="h-5 w-5" strokeWidth={2.2} />
              Close
            </button>
          </div>

          <div className="relative aspect-video w-full bg-black">
            {playing && (
              <iframe
                src={embedUrl(featuredVideo.id)}
                title={`Video: ${featuredVideo.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            )}
          </div>

          <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 sm:py-5 md:flex-row md:items-center md:justify-between">
            <p id="video-dialog-desc" className="text-[0.95rem] leading-relaxed text-on-dark-muted">
              Captions are on. Press <kbd className="rounded border border-white/30 px-1.5 text-on-dark">Esc</kbd> or
              choose Close to stop the video.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={popOut}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-5 text-[0.95rem] font-semibold text-on-dark transition-colors hover:border-white hover:bg-white/10"
              >
                <PictureInPicture2 aria-hidden className="h-5 w-5" strokeWidth={1.8} />
                Open in its own window
              </button>
              <a
                href={`https://www.youtube.com/watch?v=${featuredVideo.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-5 text-[0.95rem] font-semibold text-on-dark transition-colors hover:border-white hover:bg-white/10"
              >
                <ExternalLink aria-hidden className="h-5 w-5" strokeWidth={1.8} />
                Watch on YouTube
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
          {popupBlocked && (
            <p role="alert" className="border-t border-white/15 px-4 py-3 text-[0.95rem] text-gold-light sm:px-6">
              Your browser blocked the new window. Please allow pop-ups for this site, or use
              “Watch on YouTube”.
            </p>
          )}
        </div>
      </dialog>
    </VideoContext.Provider>
  );
}

export function useVideo() {
  const ctx = useContext(VideoContext);
  if (!ctx) throw new Error("useVideo must be used inside <VideoProvider>");
  return ctx;
}

/** A button that opens the video window. */
export function PlayVideoButton({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { openVideo } = useVideo();
  return (
    <button type="button" onClick={openVideo} aria-haspopup="dialog" className={className}>
      {children}
    </button>
  );
}
