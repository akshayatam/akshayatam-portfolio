type ImageOptions = {
  width: number;
  quality?: number;
};

function parseSanityImage(src: string): URL | undefined {
  try {
    const url = new URL(src);

    if (url.origin !== "https://cdn.sanity.io" || !url.pathname.startsWith("/images/")) {
      return undefined;
    }

    return url;
  } catch {
    return undefined;
  }
}

export function sanityImage(src: string, { width, quality = 85 }: ImageOptions): string {
  const url = parseSanityImage(src);

  if (!url) return src;

  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality));
  url.searchParams.set("fit", "max");
  url.searchParams.set("auto", "format");

  return url.toString();
}

export function sanityImageSrcSet(
  src: string,
  widths: readonly number[],
  quality = 85,
): string | undefined {
  const url = parseSanityImage(src);

  if (!url) return undefined;

  const dimensions = url.pathname.match(/-(\d+)x\d+\.[a-z0-9]+(?:\/|$)/i);

  const originalWidth = Number(dimensions?.[1]);

  if (!Number.isFinite(originalWidth) || originalWidth <= 0) {
    return undefined;
  }

  const candidates = [
    ...new Set(
      widths
        .filter((width) => Number.isInteger(width) && width > 0)
        .map((width) => Math.min(width, originalWidth)),
    ),
  ].sort((a, b) => a - b);

  if (!candidates.length) return undefined;

  return candidates.map((width) => `${sanityImage(src, { width, quality })} ${width}w`).join(", ");
}

export const IMAGE_PRESETS = {
  project: {
    widths: [320, 640, 960, 1120],
    fallback: 640,
    quality: 85,
  },

  thumbnail: {
    widths: [160, 320, 480, 640],
    fallback: 320,
    quality: 85,
  },

  article: {
    widths: [336, 672, 1008, 1344],
    fallback: 672,
    quality: 85,
  },

  related: {
    widths: [128, 256, 384],
    fallback: 256,
    quality: 80,
  },

  lightbox: {
    width: 1600,
    quality: 90,
  },
} as const;
