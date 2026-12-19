import { photoSrcSet, photoUrl } from "@/lib/images";

type PhotoProps = {
  id: string;
  alt: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
};

/**
 * Responsive image with a native srcset. The CDN delivers compressed, already
 * resized files so each breakpoint downloads an appropriately sized asset.
 *
 * The image is absolutely positioned so that it always fills its aspect-ratio
 * container without influencing layout — this keeps every crop exact across
 * breakpoints.
 */
export function Photo({
  id,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  eager = false,
}: PhotoProps) {
  return (
    <img
      src={photoUrl(id, 1440)}
      srcSet={photoSrcSet(id)}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}

type CaptionedPhotoProps = PhotoProps & {
  caption?: string;
  wrapperClassName?: string;
};

/** Image plus a small editorial caption for destination-imagery transparency. */
export function CaptionedPhoto({
  caption,
  wrapperClassName = "",
  className = "",
  ...rest
}: CaptionedPhotoProps) {
  return (
    <figure className={wrapperClassName}>
      <div className={`relative h-full w-full ${className}`}>
        <Photo {...rest} />
      </div>
      {caption ? (
        <figcaption className="mt-3 font-label text-[10px] uppercase tracking-[0.22em] text-navy/45">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
