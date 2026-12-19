import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFooterNav } from "@/components/page-footer-nav";
import { PublishedResearchNotes } from "@/components/published-research-notes";
import { DestinationGuideSections } from "@/components/destination-guide";
import { DestinationProfileCard } from "@/components/destination-profile-card";
import { Photo } from "@/components/photo";
import { SaveButton } from "@/components/save-button";
import { getDestinationProfile } from "@/lib/profiles";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const content = await getSiteContent();
  return content.destinationsData.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const destination = content.destinationsData.find((item) => item.slug === slug);
  if (!destination) return { title: "Destination not found" };
  const profile = await getDestinationProfile(slug);
  const description = profile.seo.description || destination.intro;
  return {
    title: profile.seo.title || destination.name,
    description,
    openGraph: {
      title: `${destination.name}, Palawan — Palawan Collective`,
      description,
    },
  };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const content = await getSiteContent();
  const destinations = content.destinationsData;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) notFound();

  const related = content.retreatsData.filter((retreat) => retreat.destinationSlug === destination.slug);
  const guide = content.destinationGuidesData[destination.slug];
  const profile = await getDestinationProfile(destination.slug);
  const relatedJournal = content.journalData.filter((article) => article.destinationSlugs?.includes(destination.slug));
  const index = destinations.findIndex((item) => item.slug === destination.slug);
  const prev = destinations[(index - 1 + destinations.length) % destinations.length];
  const next = destinations[(index + 1) % destinations.length];

  return (
    <>
      <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-navy">
        <Photo
          id={destination.image.id}
          alt={destination.image.alt}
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
          <nav aria-label="Breadcrumb" className="eyebrow rise flex flex-wrap items-center gap-3 text-ivory/70">
            <Link href="/#route-map" className="transition-colors hover:text-gold">
              Route map
            </Link>
            <span className="h-px w-6 bg-gold" aria-hidden />
            <span>
              {destination.region} · Palawan
            </span>
          </nav>
          <h1 className="display rise-late mt-5 max-w-[20ch] text-[clamp(2.25rem,5.4vw,4.75rem)] text-ivory">
            {destination.name}
          </h1>
          <p className="rise-late mt-3 font-display text-[clamp(1.1rem,1.8vw,1.5rem)] italic text-gold">
            {destination.tagline}
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-display text-[1.35rem] leading-[1.55] text-navy/85">
                {destination.intro}
              </p>
              <div className="mt-6 space-y-6">
                {destination.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[15px] leading-relaxed text-navy/70">
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="eyebrow mt-12 flex items-center gap-3 text-navy/45">
                <span className="h-px w-8 bg-gold" aria-hidden />
                Experiences
              </h2>
              <ul className="mt-5">
                {destination.experiences.map((experience) => (
                  <li key={experience} className="flex items-start gap-3 border-t border-navy/12 py-3.5">
                    <span className="mt-[6px] h-px w-3 shrink-0 bg-gold" aria-hidden />
                    <span className="text-[14px] leading-snug text-navy/80">{experience}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-t border-navy/12 pt-4 text-[11px] leading-relaxed text-navy/40">
                Destination imagery of {destination.name}, Palawan. Not a photograph of a named property.
              </p>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="border border-navy/12 bg-sand/40 p-6 lg:sticky lg:top-28">
                <p className="eyebrow text-[9px] text-navy/45">Where you are</p>
                <p className="mt-3 font-display text-[1.4rem] font-light text-navy">{destination.name}</p>
                <dl className="mt-4 space-y-3 border-t border-navy/10 pt-4 text-[12px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-navy/45">Latitude</dt>
                    <dd className="font-label tracking-[0.08em] text-navy/75">{destination.coords.lat.toFixed(3)}° N</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-navy/45">Longitude</dt>
                    <dd className="font-label tracking-[0.08em] text-navy/75">{destination.coords.lng.toFixed(3)}° E</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-navy/45">Journey</dt>
                    <dd className="text-navy/75">{destination.onRoute ? "On the 14-day route" : "Beyond the route"}</dd>
                  </div>
                </dl>
                <Link href="/#enquire" className="btn btn-navy mt-6 w-full">
                  Plan a Journey Here
                </Link>
                <SaveButton kind="destination" slug={destination.slug} full className="mt-3" />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {guide ? <DestinationGuideSections destination={destination} guide={guide} /> : null}

      <DestinationProfileCard
        destination={destination}
        guide={guide}
        profile={profile}
        retreats={related}
        journal={relatedJournal}
      />

      <PublishedResearchNotes targetKind="destination" targetSlug={destination.slug} />

      {related.length > 0 ? (
        <section className="border-t border-navy/10 bg-ivory py-16 lg:py-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[clamp(1.6rem,2.6vw,2.25rem)] text-navy">Retreats here</h2>
              <Link href="/#retreats" className="link-gold">
                The full collection →
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((retreat) => (
                <article key={retreat.slug} className="flex gap-5">
                  <Link
                    href={`/retreats/${retreat.slug}`}
                    className="img-zoom relative aspect-[4/3] w-2/5 shrink-0 overflow-hidden rounded-xl"
                  >
                    <Photo
                      id={retreat.image.id}
                      alt={retreat.image.alt}
                      sizes="(max-width: 768px) 100vw, 20vw"
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-col items-start py-1">
                    <p className="eyebrow text-[9px] text-navy/40">{retreat.location}</p>
                    <h3 className="mt-1 font-display text-[1.3rem] font-light leading-tight text-navy">
                      <Link href={`/retreats/${retreat.slug}`} className="transition-colors duration-300 hover:text-gold-deep">
                        {retreat.name}
                      </Link>
                    </h3>
                    <p className="mt-1 font-display text-[0.95rem] italic leading-snug text-gold-deep">
                      {retreat.positioning}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                      <Link href={`/retreats/${retreat.slug}`} className="link-gold inline-flex items-center gap-2">
                        Explore retreat <span aria-hidden>→</span>
                      </Link>
                      <SaveButton kind="retreat" slug={retreat.slug} className="!px-3 !py-2 !text-[9px]" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <PageFooterNav
        prev={{ href: `/destinations/${prev.slug}`, eyebrow: "Previous destination", title: prev.name }}
        next={{ href: `/destinations/${next.slug}`, eyebrow: "Next destination", title: next.name }}
        related={[
          { href: "/#route-map", label: "Route map" },
          { href: "/#journey", label: "The Palawan Passage" },
          { href: "/#destinations", label: "All destinations" },
          { href: "/#enquire", label: "Plan your journey" },
        ]}
        backHref="/#destinations"
        backLabel="All destinations"
      />
    </>
  );
}
