'use client';

import { useState } from 'react';
import Image from 'next/image';
import { parseVideoUrl, type ParsedVideo } from '@/lib/video';

const PROVIDER_LABEL = { youtube: 'YouTube', vimeo: 'Vimeo' } as const;

/**
 * Click-to-load video.
 *
 * Nothing is requested from YouTube or Vimeo until the viewer presses play.
 * A normal embed contacts them on page load, which sends the visitor's IP and,
 * for YouTube, sets cookies before anyone has consented to anything. That
 * would quietly undermine the consent banner, so the poster is served from our
 * own storage and the iframe is inserted only on a deliberate click.
 *
 * The click is the viewer's own decision to load it, which is why this does
 * not need to wait for the marketing consent category. The label says plainly
 * what pressing play will do.
 */
export function VideoEmbed({
  videoUrl,
  poster,
  title,
  className = '',
}: {
  videoUrl: string;
  poster?: string | null;
  title: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const video: ParsedVideo | null = parseVideoUrl(videoUrl);

  if (!video) {
    return (
      <div className={`flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-flag/50 bg-flag/[0.05] p-6 text-center ${className}`}>
        <p className="text-sm text-flag">
          This video link is not a recognised YouTube or Vimeo URL.
        </p>
      </div>
    );
  }

  const provider = PROVIDER_LABEL[video.provider];

  if (playing) {
    return (
      <div className={`relative aspect-video w-full overflow-hidden rounded-xl bg-black ${className}`}>
        <iframe
          src={video.embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <div className={`relative aspect-video w-full overflow-hidden rounded-xl bg-surface-2 ${className}`}>
      {poster ? (
        <Image
          src={poster}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 800px"
          className="object-cover"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_40%,rgba(59,130,246,0.18),transparent_70%)]" />
      )}

      <div aria-hidden="true" className="absolute inset-0 bg-canvas/35" />

      <button
        type="button"
        onClick={() => setPlaying(true)}
        className="group absolute inset-0 flex flex-col items-center justify-center gap-4 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-[-6px] focus-visible:outline-accent"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-7 w-7 fill-canvas sm:h-9 sm:w-9">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="max-w-xs px-4 text-center text-xs leading-relaxed text-ink">
          Play video
          <span className="mt-1 block text-muted">
            Loads from {provider}, which may set its own cookies
          </span>
        </span>
        <span className="sr-only">
          Play {title}. The video is loaded from {provider} only when you press this.
        </span>
      </button>

      <a
        href={video.watchUrl}
        target="_blank"
        rel="noopener"
        className="absolute bottom-3 right-3 rounded-full bg-canvas/80 px-3 py-1.5 text-xs text-ink underline underline-offset-4 backdrop-blur hover:text-accent"
      >
        Watch on {provider}
      </a>
    </div>
  );
}
