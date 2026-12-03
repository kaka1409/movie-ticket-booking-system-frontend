"use client";

import { useEffect, useState } from "react";
import { Image as ImageIcon, ImageOff, Play } from "lucide-react";
import { toTrailerEmbedUrl } from "@/features/movies/utils/trailer";

/**
 * Live previews for the poster/trailer URL fields in `MovieFormFields`. Both
 * sit in a reserved `aspect-*` frame under their input: dashed placeholder
 * while the field is empty or invalid, the media itself once the URL parses.
 * Both previews share `aspect-video` so the side-by-side cells are exactly
 * level; the portrait poster is `object-cover`-cropped into the frame. The
 * trailer iframe waits for a short debounce so a half-typed URL never mounts
 * a player.
 */
export function PosterPreview({ url }: { url: string }) {
  // The failed URL itself is the state, so editing the field clears the error
  // without an effect.
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const trimmed = url.trim();
  const isHttpUrl = /^https?:\/\//i.test(trimmed);
  const hasError = failedUrl === trimmed;

  return (
    <span className="relative mt-2 block aspect-video w-full overflow-hidden rounded-lg border border-(--color-border) bg-(--color-surface-2)">
      {trimmed === "" || !isHttpUrl ? (
        <Placeholder icon={trimmed === "" ? ImageIcon : ImageOff} />
      ) : hasError ? (
        <Placeholder icon={ImageOff} />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element -- poster hosts are outside the next/image allowlist */
        <img
          src={trimmed}
          alt=""
          loading="lazy"
          onError={() => setFailedUrl(trimmed)}
          className="h-full w-full object-cover"
        />
      )}
    </span>
  );
}

export function TrailerPreview({ url }: { url: string }) {
  const [debouncedUrl, setDebouncedUrl] = useState(url);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedUrl(url), 600);
    return () => clearTimeout(timer);
  }, [url]);

  const embedUrl = toTrailerEmbedUrl(debouncedUrl);

  return (
    <span className="relative mt-2 block aspect-video w-full overflow-hidden rounded-lg border border-(--color-border) bg-black">
      {embedUrl ? (
        <iframe
          src={embedUrl}
          title="Trailer preview"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <Placeholder icon={Play} />
      )}
    </span>
  );
}

function Placeholder({ icon: Icon }: { icon: typeof ImageIcon }) {
  return (
    <span className="absolute inset-0 flex items-center justify-center border border-dashed border-(--color-border-strong) text-(--color-text-muted)">
      <Icon size={22} aria-hidden />
    </span>
  );
}
