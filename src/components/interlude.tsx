import { Photo } from "@/components/photo";
import type { Photo as PhotoData } from "@/lib/images";

export function Interlude({
  image,
  quote,
  source,
}: {
  image: PhotoData;
  quote: string;
  source?: string;
}) {
  return (
    <section className="relative">
      <div className="relative h-[46vh] min-h-[300px] w-full sm:h-[56vh] sm:min-h-[380px]">
        <Photo
          id={image.id}
          alt={image.alt}
          sizes="100vw"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/35" aria-hidden />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <blockquote className="max-w-2xl text-center">
            <p className="display text-[clamp(1.5rem,3.2vw,2.6rem)] italic leading-snug text-ivory">
              {quote}
            </p>
            {source ? (
              <footer className="eyebrow mt-5 text-[9px] text-gold">
                {source}
              </footer>
            ) : null}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
