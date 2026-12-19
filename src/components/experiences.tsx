import { Photo } from "@/components/photo";
import type { SiteContent } from "@/lib/site-content";

type ExperiencesConfig = SiteContent["experiences"];
const layouts = [
  "lg:col-span-7 aspect-[4/3] sm:aspect-[16/10]",
  "lg:col-span-5 aspect-[4/3] sm:aspect-[4/5]",
  "lg:col-span-5 aspect-[4/3] sm:aspect-[4/5]",
  "lg:col-span-7 aspect-[4/3] sm:aspect-[16/10]",
];

export function Experiences({ config }: { config: ExperiencesConfig }) {
  return (
    <section id="experiences" className="scroll-mt-20 bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-navy/50">
              <span className="h-px w-8 bg-gold" aria-hidden />
              {config.eyebrow}
            </p>
            <h2 className="display mt-6 text-[clamp(2.25rem,4.4vw,3.75rem)] text-navy">
              {config.titleLines[0]}<br /><em className="italic">{config.titleLines[1]}</em>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[14px] leading-relaxed text-navy/65">{config.introduction}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-6">
          {config.items.map((experience, index) => (
            <a key={`${experience.title}-${index}`} href={experience.href} className={`group relative overflow-hidden rounded-xl ${layouts[index % layouts.length]}`}>
              <Photo id={experience.image.id} alt={experience.image.alt} sizes="(max-width: 1024px) 100vw, 50vw" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" aria-hidden />
              <span className="absolute inset-x-0 bottom-0 block p-5 sm:p-6">
                <span className="eyebrow block text-[9px] text-gold">{experience.tag}</span>
                <span className="mt-2 block font-display text-[1.55rem] font-light leading-tight text-ivory sm:text-[1.9rem]">{experience.title}</span>
                <span className="mt-1.5 block max-w-sm text-[12.5px] leading-relaxed text-ivory/70">{experience.blurb}</span>
                <span className="mt-4 inline-flex items-center gap-2 font-label text-[9px] uppercase tracking-[0.18em] text-ivory/60 transition-colors duration-300 group-hover:text-gold">
                  Discover <span aria-hidden>→</span>
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
