import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { ReactNode } from "react";
import profile320 from "@/assets/profile-akshay-atam-320.webp";
import profile640 from "@/assets/profile-akshay-atam-640.webp";
import profile960 from "@/assets/profile-akshay-atam-960.webp";
import { cn } from "@/lib/utils";
import { IMAGE_PRESETS, sanityImage, sanityImageSrcSet } from "@/lib/sanity-image";

export function ProfileImage({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={profile640}
      srcSet={`${profile320} 320w, ${profile640} 640w, ${profile960} 960w`}
      sizes={
        priority
          ? "(max-width: 767px) 256px, 320px"
          : "(max-width: 767px) calc(100vw - 32px), 320px"
      }
      alt="Portrait of Akshay Atam"
      width={960}
      height={960}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("profile-image", className)}
    />
  );
}

export function ContentThumbnail({
  src,
  alt,
  className,
  width = 1400,
  height = 900,
  sizes = "(max-width: 639px) calc(100vw - 32px), 160px",
}: {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
}) {
  const preset = IMAGE_PRESETS.thumbnail;

  return (
    <img
      src={sanityImage(src, {
        width: preset.fallback,
        quality: preset.quality,
      })}
      srcSet={sanityImageSrcSet(src, preset.widths, preset.quality)}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={cn("content-thumbnail", className)}
    />
  );
}

export function ImageLightbox({
  src,
  alt,
  caption,
  children,
}: {
  src: string;
  alt: string;
  caption?: string | undefined;
  children: ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="lightbox-content">
        <DialogTitle className="sr-only">Enlarged image</DialogTitle>
        <DialogDescription className="sr-only">{alt}</DialogDescription>

        <figure>
          <img
            src={sanityImage(src, {
              width: IMAGE_PRESETS.lightbox.width,
              quality: IMAGE_PRESETS.lightbox.quality,
            })}
            alt={alt}
            width={1600}
            height={1200}
            decoding="async"
            className="lightbox-image"
          />

          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      </DialogContent>
    </Dialog>
  );
}

export function LightboxImage({
  src,
  alt,
  caption,
  className,
  sizes = "(max-width: 703px) calc(100vw - 32px), 672px",
}: {
  src: string;
  alt: string;
  caption?: string | undefined;
  className?: string | undefined;
  sizes?: string;
}) {
  const preset = IMAGE_PRESETS.article;

  return (
    <ImageLightbox src={src} alt={alt} caption={caption}>
      <button
        type="button"
        className={cn("lightbox-trigger", className)}
        aria-label={`Enlarge image: ${alt}`}
      >
        <img
          src={sanityImage(src, {
            width: preset.fallback,
            quality: preset.quality,
          })}
          srcSet={sanityImageSrcSet(src, preset.widths, preset.quality)}
          sizes={sizes}
          alt={alt}
          width={1400}
          height={900}
          loading="lazy"
          decoding="async"
          className="content-thumbnail lightbox-thumbnail"
        />
      </button>
    </ImageLightbox>
  );
}
