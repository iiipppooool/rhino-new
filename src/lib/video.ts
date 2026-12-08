/**
 * Video URL parsing for vlogs.
 *
 * Only YouTube and Vimeo are accepted, and only as a recognised ID. Anything
 * else is rejected rather than passed through, so an arbitrary URL can never
 * reach an iframe src.
 */

export type VideoProvider = 'youtube' | 'vimeo';

export type ParsedVideo = {
  provider: VideoProvider;
  id: string;
  /** Privacy-preserving embed URL, used only after the viewer clicks play. */
  embedUrl: string;
  /** Where to send someone who would rather watch it on the original site. */
  watchUrl: string;
};

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const VIMEO_ID = /^\d{6,12}$/;

export function parseVideoUrl(input: string | null | undefined): ParsedVideo | null {
  if (!input) return null;
  const raw = input.trim();
  if (!raw) return null;

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;

  const host = url.hostname.replace(/^www\./, '').toLowerCase();

  // YouTube: watch?v=, youtu.be/, /embed/, /shorts/, /live/
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    const v = url.searchParams.get('v');
    const path = url.pathname.split('/').filter(Boolean);
    const fromPath =
      ['embed', 'shorts', 'live', 'v'].includes(path[0] ?? '') ? path[1] : undefined;
    const id = v ?? fromPath;
    if (id && YOUTUBE_ID.test(id)) return youtube(id);
    return null;
  }
  if (host === 'youtu.be') {
    const id = url.pathname.split('/').filter(Boolean)[0];
    if (id && YOUTUBE_ID.test(id)) return youtube(id);
    return null;
  }

  // Vimeo: vimeo.com/<id> and player.vimeo.com/video/<id>
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const parts = url.pathname.split('/').filter(Boolean);
    const id = parts[0] === 'video' ? parts[1] : parts[0];
    if (id && VIMEO_ID.test(id)) {
      return {
        provider: 'vimeo',
        id,
        embedUrl: `https://player.vimeo.com/video/${id}?dnt=1&autoplay=1`,
        watchUrl: `https://vimeo.com/${id}`,
      };
    }
    return null;
  }

  return null;
}

function youtube(id: string): ParsedVideo {
  return {
    provider: 'youtube',
    id,
    // youtube-nocookie plus autoplay, because the iframe is only ever inserted
    // after the viewer has clicked play.
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`,
    watchUrl: `https://www.youtube.com/watch?v=${id}`,
  };
}

/** mm:ss, or h:mm:ss past an hour. */
export function formatDuration(seconds: number | null | undefined): string | null {
  if (!seconds || seconds <= 0) return null;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}
