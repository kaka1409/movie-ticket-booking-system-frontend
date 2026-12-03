import { describe, expect, it } from "vitest";

import { toTrailerEmbedUrl } from "@/features/movies/utils/trailer";

describe("toTrailerEmbedUrl", () => {
  it("returns null for empty, malformed or non-http input", () => {
    expect(toTrailerEmbedUrl(null)).toBeNull();
    expect(toTrailerEmbedUrl(undefined)).toBeNull();
    expect(toTrailerEmbedUrl("   ")).toBeNull();
    expect(toTrailerEmbedUrl("not a url")).toBeNull();
    expect(toTrailerEmbedUrl("ftp://youtube.com/watch?v=abc123")).toBeNull();
  });

  it("embeds youtube watch, shorts, embed and youtu.be links via youtube-nocookie", () => {
    expect(toTrailerEmbedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe(
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0",
    );
    expect(toTrailerEmbedUrl("https://youtu.be/dQw4w9WgXcQ")).toBe(
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0",
    );
    expect(toTrailerEmbedUrl("https://www.youtube.com/shorts/dQw4w9WgXcQ")).toBe(
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0",
    );
    expect(toTrailerEmbedUrl("https://www.youtube.com/embed/dQw4w9WgXcQ")).toBe(
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0",
    );
  });

  it("embeds vimeo watch and player links", () => {
    expect(toTrailerEmbedUrl("https://vimeo.com/123456789")).toBe(
      "https://player.vimeo.com/video/123456789?autoplay=1",
    );
    expect(toTrailerEmbedUrl("https://player.vimeo.com/video/123456789")).toBe(
      "https://player.vimeo.com/video/123456789?autoplay=1",
    );
  });

  it("rejects unknown hosts and malformed video ids", () => {
    expect(toTrailerEmbedUrl("https://example.com/watch?v=dQw4w9WgXcQ")).toBeNull();
    expect(toTrailerEmbedUrl("https://www.youtube.com/watch?v=short")).toBeNull();
    expect(toTrailerEmbedUrl("https://vimeo.com/abc")).toBeNull();
    expect(toTrailerEmbedUrl("https://www.youtube.com/feed")).toBeNull();
  });
});
