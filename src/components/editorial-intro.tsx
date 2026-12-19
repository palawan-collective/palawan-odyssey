import { Photo } from "@/components/photo";
import type { SiteContent } from "@/lib/site-content";

type IntroductionConfig = SiteContent["introduction"];

export function EditorialIntro({ config }: { config: IntroductionConfig }) {
  const [leadImage, lagoonImage, retreatImage] = config.images;
  return (
    <section className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-xl bg-sand sm:aspect-[4/5] sm:w-[58%]">
                <Photo id={leadImage.id} alt={leadImage.alt} sizes="(max-width: 640px) 100vw, 34vw" className="h-full w-full object-cover" />
              </div>
              <div className="flex gap-3 sm:w-[42%] sm:flex-col">
                <div className="img-zoom relative aspect-square flex-1 overflow-hidden rounded-xl bg-sand">
                  <Photo id={lagoonImage.id} alt={lagoonImage.alt} sizes="(max-width: 640px) 50vw, 20vw" className="h-full w-full object-cover" />
                </div>
                <div className="img-zoom relative aspect-[4/3] flex-1 overflow-hidden rounded-xl bg-sand">
                  <Photo id={retreatImage.id} alt={retreatImage.alt} sizes="(max-width: 640px) 50vw, 20vw" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
            <p className="eyebrow flex items-center gap-3 text-navy/50">
              <span className="h-px w-8 bg-gold" aria-hidden />
              {config.eyebrow}
            </p>
            <h2 className="display mt-6 text-[clamp(2.25rem,4.4vw,3.75rem)] text-navy">
              {config.titleLines[0]}<br /><em className="italic">{config.titleLines[1]}</em>
            </h2>
            <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-navy/70">
              {config.paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 30)}`}>{paragraph}</p>)}
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a href={`#${config.ctaHash}`} className="btn btn-navy">{config.ctaLabel}</a>
              <span className="eyebrow text-navy/40">{config.closingLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
