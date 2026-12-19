import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFooterNav } from "@/components/page-footer-nav";
import { Photo } from "@/components/photo";
import { PublishedResearchNotes } from "@/components/published-research-notes";
import { RetreatProfilePanel } from "@/components/retreat-profile-panel";
import { SaveButton } from "@/components/save-button";
import { getRetreatProfile } from "@/lib/profiles";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const content = await getSiteContent();
  return content.retreatsData.map((retreat) => ({ slug: retreat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const retreat = content.retreatsData.find((item) => item.slug === slug);
  if (!retreat) return { title: "Retreat not found" };
  const profile = await getRetreatProfile(slug);
  const description = profile.seo.description || retreat.summary;
  return {
    title: profile.seo.title || retreat.name,
    description,
    openGraph: {
      title: `${retreat.name} — Palawan Collective`,
      description,
    },
  };
}

export default async function RetreatPage({ params }: Props) {
  const { slug } = await params;
  const content = await getSiteContent();
  const retreats = content.retreatsData;
  const retreat = retreats.find((item) => item.slug === slug);
  if (!retreat) notFound();

  const profile = await getRetreatProfile(retreat.slug);
  const destination = content.destinationsData.find((item) => item.slug === retreat.destinationSlug);
  const relatedJournal = content.journalData.filter(
    (article) =>
      article.retreatSlugs?.includes(retreat.slug) ||
      article.destinationSlugs?.includes(retreat.destinationSlug),
  );

  const related = retreats.filter((item) => item.slug !== retreat.slug).slice(0, 3);
  const index = retreats.findIndex((item) => item.slug === retreat.slug);
  const prevRetreat = retreats[(index - 1 + retreats.length) % retreats.length];
  const nextRetreat = retreats[(index + 1) % retreats.length];

  return (
    <>
      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-navy">
        <Photo
          id={retreat.image.id}
          alt={retreat.image.alt}
          eager
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/40" aria-hidden />
        <div
          className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy via-navy/40 to-transparent"
          aria-hidden
        />
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-10 pt-32 sm:px-8 lg:px-12 lg:pb-14">
          <p className="eyebrow rise flex items-center gap-3 text-ivory/70">
            <span className="h-px w-8 bg-gold" aria-hidden />
            {retreat.location} · Retreat {retreat.index}
          </p>
          <h1 className="display rise-late mt-5 max-w-[18ch] text-[clamp(2.25rem,5.4vw,4.75rem)] text-ivory">
            {retreat.name}
          </h1>
          <p className="rise-late mt-3 font-display text-[clamp(1.1rem,1.8vw,1.5rem)] italic text-gold">
            {retreat.positioning}
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[10px] text-navy/45">{retreat.tagline}</p>
              <div className="mt-6 space-y-6">
                {retreat.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className={
                      index === 0
                        ? "font-display text-[1.3rem] leading-[1.55] text-navy/85"
                        : "text-[15px] leading-relaxed text-navy/70"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="eyebrow mt-12 flex items-center gap-3 text-navy/45">
                <span className="h-px w-8 bg-gold" aria-hidden />
                Property Notes
              </h2>
              <ul className="mt-5 grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {retreat.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 border-t border-navy/12 py-3 text-[13px] leading-snug text-navy/75"
                  >
                    <span className="mt-[6px] h-px w-3 shrink-0 bg-gold" aria-hidden />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-12 grid gap-3 sm:grid-cols-2">
                {retreat.gallery.map((item) => (
                  <figure key={item.photo.id}>
                    <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-xl bg-sand">
                      <Photo
                        id={item.photo.id}
                        alt={item.photo.alt}
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[10px] leading-relaxed tracking-wide text-navy/40">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <p className="mt-8 border-t border-navy/12 pt-4 text-[11px] leading-relaxed text-navy/40">
                {retreat.imageryNote}
              </p>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="border border-navy/12 bg-sand/40 p-6 lg:sticky lg:top-28">
                <p className="eyebrow text-[9px] text-navy/45">At a glance</p>
                <dl className="mt-4 space-y-4">
                  <div>
                    <dt className="font-label text-[9px] uppercase tracking-[0.18em] text-navy/40">
                      Setting
                    </dt>
                    <dd className="mt-0.5 text-[13px] leading-snug text-navy/80">
                      {retreat.setting}
                    </dd>
                  </div>
                  <div className="border-t border-navy/10 pt-4">
                    <dt className="font-label text-[9px] uppercase tracking-[0.18em] text-navy/40">
                      Character
                    </dt>
                    <dd className="mt-0.5 text-[13px] leading-snug text-navy/80">
                      {retreat.character}
                    </dd>
                  </div>
                  <div className="border-t border-navy/10 pt-4">
                    <dt className="font-label text-[9px] uppercase tracking-[0.18em] text-navy/40">
                      Best for
                    </dt>
                    <dd className="mt-0.5 text-[13px] leading-snug text-navy/80">
                      {retreat.bestFor}
                    </dd>
                  </div>
                </dl>

                <Link href="/#enquire" className="btn btn-navy mt-6 w-full">
                  Enquire About This Retreat
                </Link>
                <SaveButton kind="retreat" slug={retreat.slug} full className="mt-3" />
                <Link
                  href="/#retreats"
                  className="link-gold mt-4 block text-center"
                >
                  Back to the collection
                </Link>

                <p className="mt-5 border-t border-navy/10 pt-4 text-[10.5px] leading-relaxed text-navy/40">
                  Collection notes are indicative. Confirm facilities, access
                  and availability directly with the property before travel.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <RetreatProfilePanel
        retreat={retreat}
        profile={profile}
        destinationName={destination?.name ?? retreat.location}
        journal={relatedJournal}
      />

      <PublishedResearchNotes targetKind="retreat" targetSlug={retreat.slug} />

      <section className="border-t border-navy/10 bg-ivory py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(1.6rem,2.6vw,2.25rem)] text-navy">
              More from the collection
            </h2>
            <Link href="/#retreats" className="link-gold">
              View all ten retreats →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <article key={item.slug}>
                <Link
                  href={`/retreats/${item.slug}`}
                  className="img-zoom relative block aspect-[4/3] overflow-hidden rounded-xl"
                >
                  <Photo
                    id={item.image.id}
                    alt={item.image.alt}
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="h-full w-full object-cover"
                  />
                </Link>
                <p className="eyebrow mt-3 text-[9px] text-navy/40">
                  {item.location}
                </p>
                <h3 className="mt-1 font-display text-[1.25rem] font-light leading-tight text-navy">
                  <Link
                    href={`/retreats/${item.slug}`}
                    className="transition-colors duration-300 hover:text-gold-deep"
                  >
                    {item.name}
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PageFooterNav
        prev={{ href: `/retreats/${prevRetreat.slug}`, eyebrow: "Previous retreat", title: prevRetreat.name }}
        next={{ href: `/retreats/${nextRetreat.slug}`, eyebrow: "Next retreat", title: nextRetreat.name }}
        related={[
          { href: `/destinations/${retreat.destinationSlug}`, label: `${retreat.location.split(",")[0]} destination` },
          { href: "/#route-map", label: "Route map" },
          { href: "/#journey", label: "The Palawan Passage" },
          { href: "/#enquire", label: "Enquire about this retreat" },
        ]}
        backHref="/#retreats"
        backLabel="The collection"
      />
    </>
  );
}
