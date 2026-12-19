import Link from "next/link";
import { Photo } from "@/components/photo";
import type { Retreat } from "@/lib/retreats";
import { retreatTeasers } from "@/lib/retreat-teasers";
import type { SiteContent } from "@/lib/site-content";

type CollectionConfig = SiteContent["collection"];

const layouts = [
  { span: "lg:col-span-7", ratio: "aspect-[4/3] sm:aspect-[16/10]" },
  { span: "lg:col-span-5", ratio: "aspect-[4/3] sm:aspect-[4/5]" },
  { span: "lg:col-span-5", ratio: "aspect-[4/3] sm:aspect-square" },
  { span: "lg:col-span-7", ratio: "aspect-[4/3] sm:aspect-[16/10]" },
  { span: "lg:col-span-4", ratio: "aspect-[4/3] sm:aspect-[4/5]" },
  { span: "lg:col-span-4", ratio: "aspect-[4/3] sm:aspect-[4/5]" },
  { span: "lg:col-span-4", ratio: "aspect-[4/3] sm:aspect-[4/5]" },
  { span: "lg:col-span-7", ratio: "aspect-[4/3] sm:aspect-[3/2]" },
  { span: "lg:col-span-5", ratio: "aspect-[4/3] sm:aspect-[4/5]" },
];

function RetreatCard({ retreat, span, ratio }: { retreat: Retreat; span: string; ratio: string }) {
  const teaser = retreatTeasers[retreat.slug];
  return (
    <article className={`${span} group`}>
      <Link href={`/retreats/${retreat.slug}`} className="img-zoom relative block overflow-hidden rounded-xl bg-sand" aria-label={`Explore ${retreat.name}`}>
        <span className={`${ratio} block`}>
          <Photo id={retreat.image.id} alt={retreat.image.alt} sizes="(max-width: 768px) 100vw, 45vw" className="h-full w-full object-cover" />
        </span>
        <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 font-label text-[10px] tracking-[0.08em] text-navy">{retreat.index}</span>
      </Link>
      <div className="mt-5 border-t border-navy/15 pt-4">
        <p className="eyebrow text-[10px] text-navy/45">{retreat.location}</p>
        <h3 className="mt-2 font-display text-[1.6rem] font-light leading-[1.12] text-navy">
          <Link href={`/retreats/${retreat.slug}`} className="transition-colors duration-300 hover:text-gold-deep">{retreat.name}</Link>
        </h3>
        <p className="mt-1 font-display text-[1.05rem] italic leading-snug text-gold-deep">{teaser?.hook ?? retreat.positioning}</p>
        <p className="mt-3 text-[13px] leading-relaxed text-navy/65">{teaser?.teaser ?? retreat.summary}</p>
        {teaser ? (
          <p className="mt-4 inline-flex items-center gap-2 border border-navy/15 bg-sand/50 px-3 py-1.5 font-label text-[8px] uppercase tracking-[0.16em] text-navy/55">
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden />
            {teaser.transferBadge}
          </p>
        ) : null}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href={`/retreats/${retreat.slug}`} className="link-gold inline-flex items-center gap-2">Explore Retreat<span aria-hidden>→</span></Link>
          <Link href="/#enquire" className="font-label text-[10px] uppercase tracking-[0.18em] text-navy/40 transition-colors duration-300 hover:text-navy">Enquire</Link>
        </div>
      </div>
    </article>
  );
}

export function RetreatCollection({ config, retreats }: { config: CollectionConfig; retreats: Retreat[] }) {
  if (retreats.length === 0) {
    return (
      <section id="retreats" className="scroll-mt-20 bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <p className="eyebrow text-navy/50">{config.eyebrow}</p>
          <h2 className="display mt-6 text-[clamp(2rem,4vw,3.5rem)] text-navy">The collection is being curated.</h2>
        </div>
      </section>
    );
  }
  const leadRetreat = retreats.find((item) => item.slug === config.leadRetreatSlug) ?? retreats[0];
  const otherRetreats = retreats.filter((item) => item.slug !== leadRetreat.slug);

  return (
    <section id="retreats" className="scroll-mt-20 bg-ivory">
      <div className="mx-auto max-w-[1400px] px-5 pt-4 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-navy/50"><span className="h-px w-8 bg-gold" aria-hidden />{config.eyebrow}</p>
            <h2 className="display mt-6 text-[clamp(2.25rem,4.4vw,4rem)] text-navy">{config.titleLines[0]}<br /><em className="italic">{config.titleLines[1]}</em></h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[15px] leading-relaxed text-navy/65">{config.subtitle}</p>
            <p className="eyebrow mt-5 text-[10px] text-navy/40">{config.countLabel}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[1400px] px-5 sm:px-8 lg:mt-20 lg:px-12">
        <div className="bg-sand px-5 py-10 sm:px-8 lg:px-14 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-xl bg-ivory lg:col-span-7 lg:aspect-[5/4]">
              <Link href={`/retreats/${leadRetreat.slug}`} className="block h-full" aria-label={`Explore ${leadRetreat.name}`}>
                <Photo id={leadRetreat.image.id} alt={leadRetreat.image.alt} eager sizes="(max-width: 1024px) 100vw, 55vw" className="h-full w-full object-cover" />
              </Link>
              <span className="pointer-events-none absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 font-label text-[11px] tracking-[0.08em] text-navy">{leadRetreat.index}</span>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="eyebrow text-[10px] text-gold-deep">{config.leadLabel}</p>
              <h3 className="display mt-4 text-[clamp(1.9rem,3vw,2.75rem)] text-navy">{leadRetreat.name}</h3>
              <p className="mt-2 font-display text-[1.15rem] italic text-gold-deep">{leadRetreat.positioning}</p>
              <p className="mt-4 text-[14px] leading-relaxed text-navy/70">{leadRetreat.summary}</p>
              <ul className="mt-6 space-y-2.5">
                {leadRetreat.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 border-t border-navy/10 pt-2.5 text-[13px] leading-snug text-navy/75">
                    <span className="mt-[7px] h-px w-3 shrink-0 bg-gold" aria-hidden />{highlight}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href={`/retreats/${leadRetreat.slug}`} className="btn btn-navy">{config.exploreCta}</Link>
                <Link href="/#enquire" className="link-gold inline-flex items-center gap-2">{config.enquireCta}<span aria-hidden>→</span></Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-16 sm:px-8 lg:px-12 lg:pb-28 lg:pt-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-navy/15 pb-5">
          <p className="eyebrow text-[10px] text-navy/45">{config.remainingLabel}</p>
          <p className="max-w-md text-[13px] leading-relaxed text-navy/55">{config.closingNote}</p>
        </div>
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          {otherRetreats.map((retreat, index) => {
            const layout = layouts[index % layouts.length];
            return <RetreatCard key={retreat.slug} retreat={retreat} span={layout.span} ratio={layout.ratio} />;
          })}
        </div>
      </div>
    </section>
  );
}
