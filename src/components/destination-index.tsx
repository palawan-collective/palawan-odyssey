import { Photo } from "@/components/photo";
import type { Destination } from "@/lib/destinations";
import type { SiteContent } from "@/lib/site-content";

type DestinationSectionConfig = SiteContent["destinations"];

const layouts = [
  { span: "lg:col-span-7", ratio: "aspect-[4/3] sm:aspect-[16/10]" },
  { span: "lg:col-span-5", ratio: "aspect-[4/3] sm:aspect-[4/5]" },
  { span: "lg:col-span-4", ratio: "aspect-[4/3] sm:aspect-[3/4]" },
  { span: "lg:col-span-4", ratio: "aspect-[4/3] sm:aspect-[3/4]" },
  { span: "lg:col-span-4", ratio: "aspect-[4/3] sm:aspect-[3/4]" },
  { span: "lg:col-span-5", ratio: "aspect-[4/3] sm:aspect-[4/5]" },
  { span: "lg:col-span-7", ratio: "aspect-[4/3] sm:aspect-[16/10]" },
  { span: "lg:col-span-6", ratio: "aspect-[4/3]" },
  { span: "lg:col-span-6", ratio: "aspect-[4/3]" },
];

export function DestinationIndex({ config, destinations }: { config: DestinationSectionConfig; destinations: Destination[] }) {
  return (
    <section id="destinations" className="scroll-mt-20 bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-navy/50">
              <span className="h-px w-8 bg-gold" aria-hidden />{config.eyebrow}
            </p>
            <h2 className="display mt-6 text-[clamp(2.25rem,4.4vw,3.75rem)] text-navy">
              {config.titleLines[0]}<br /><em className="italic">{config.titleLines[1]}</em>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[14px] leading-relaxed text-navy/65">{config.introduction}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
          {destinations.map((destination, index) => {
            const layout = layouts[index % layouts.length];
            return (
              <article key={destination.slug} className={layout.span}>
                <a href={`/destinations/${destination.slug}`} className="group relative block overflow-hidden rounded-xl">
                  <span className={`${layout.ratio} block`}>
                    <Photo id={destination.image.id} alt={destination.image.alt} sizes="(max-width: 768px) 100vw, 45vw" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 block p-5">
                    <span className="eyebrow block text-[9px] text-gold">{destination.region}</span>
                    <span className="mt-1.5 block font-display text-[1.7rem] font-light leading-tight text-ivory">{destination.name}</span>
                  </span>
                </a>
                <div className="mt-4 border-t border-navy/15 pt-3">
                  <p className="font-display text-[1.05rem] italic leading-snug text-gold-deep">{destination.tagline}</p>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-navy/60">{destination.intro}</p>
                  <a href={`/destinations/${destination.slug}`} className="link-gold mt-3 inline-flex items-center gap-2">Discover {destination.name}<span aria-hidden>→</span></a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
