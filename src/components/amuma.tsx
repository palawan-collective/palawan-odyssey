import { Photo } from "@/components/photo";
import type { SiteContent } from "@/lib/site-content";

type AmumaConfig = SiteContent["amuma"];

export function Amuma({ config }: { config: AmumaConfig }) {
  const [firstImage, secondImage] = config.images;
  return (
    <section id="amuma" className="scroll-mt-20 bg-forest py-20 text-ivory lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-start gap-3">
              <div className="img-zoom relative aspect-[4/5] w-[62%] overflow-hidden rounded-xl">
                <Photo id={firstImage.id} alt={firstImage.alt} sizes="(max-width: 1024px) 100vw, 30vw" className="h-full w-full object-cover" />
              </div>
              <div className="img-zoom relative mt-6 aspect-square flex-1 overflow-hidden rounded-xl sm:mt-12">
                <Photo id={secondImage.id} alt={secondImage.alt} sizes="(max-width: 1024px) 100vw, 20vw" className="h-full w-full object-cover" />
              </div>
            </div>
            <p className="mt-3 font-label text-[9px] uppercase tracking-[0.2em] text-ivory/35">Destination imagery · Palawan hospitality</p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="h-px w-8 bg-gold/60" aria-hidden />{config.eyebrow}
            </p>
            <h2 className="display mt-6 text-[clamp(2.25rem,4.4vw,3.75rem)] text-ivory">
              {config.titleLines[0]}<br /><em className="italic">{config.titleLines[1]}</em>
            </h2>
            <p className="mt-7 max-w-lg text-[14px] leading-relaxed text-ivory/65">{config.introduction}</p>
            <div className="mt-8 space-y-0 border-t border-ivory/15">
              {config.principles.map((principle) => (
                <div key={principle.label} className="flex gap-5 border-b border-ivory/15 py-4">
                  <p className="w-24 shrink-0 font-label text-[9px] uppercase tracking-[0.18em] text-gold/80">{principle.label}</p>
                  <p className="max-w-md text-[13px] leading-relaxed text-ivory/60">{principle.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 font-display text-[1.3rem] italic leading-snug text-gold">{config.closingLine}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
