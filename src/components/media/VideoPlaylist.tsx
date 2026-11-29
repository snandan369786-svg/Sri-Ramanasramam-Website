"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/**
 * YouTube video or playlist that loads only when the visitor asks for it
 * (privacy-friendly youtube-nocookie domain, nothing loads in advance).
 */
export function VideoPlaylist({
  list,
  videoId,
  title = "Video",
  poster,
}: {
  list?: string;
  videoId?: string;
  title?: string;
  poster?: string;
}) {
  const [on, setOn] = useState(false);
  const src = list
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${list}&autoplay=1&rel=0&cc_load_policy=1`
    : `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&cc_load_policy=1`;
  const thumb = poster ?? (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : undefined);

  return (
    <div className="not-prose relative my-6 aspect-video overflow-hidden rounded-2xl bg-forest-deep">
      {on ? (
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setOn(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-on-dark"
        >
          {thumb && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumb} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
          )}
          <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,58,39,0.35),rgba(18,58,39,0.85))]" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-forest-deep shadow-2xl transition-transform group-hover:scale-110">
            <Play aria-hidden className="ml-1 h-8 w-8 fill-current" />
          </span>
          <span className="relative text-lg font-semibold">
            {list ? "Play this playlist" : "Play video"}
            <span className="sr-only">: {title}</span>
          </span>
          <span className="relative max-w-sm px-6 text-center text-sm text-on-dark-muted">
            Plays here from YouTube, with captions on.
          </span>
        </button>
      )}
    </div>
  );
}
