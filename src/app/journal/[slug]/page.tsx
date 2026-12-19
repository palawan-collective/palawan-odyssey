import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const content = await getSiteContent();
  return content.journalData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const article = content.journalData.find((item) => item.slug === slug);
  if (!article) return { title: "Journal not found" };
  return {
    title: article.title,
    description: article.dek,
    openGraph: {
      title: `${article.title} — Palawan Collective Journal`,
      description: article.dek,
    },
  };
}

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params;
  const content = await getSiteContent();
  const articles = content.journalData;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 2);
  const connected = [
    ...(article.destinationSlugs ?? []).flatMap((slug) => {
      const destination = content.destinationsData.find((item) => item.slug === slug);
      return destination ? [{ href: `/destinations/${destination.slug}`, kind: "Destination", label: destination.name }] : [];
    }),
    ...(article.retreatSlugs ?? []).flatMap((slug) => {
      const retreat = content.retreatsData.find((item) => item.slug === slug);
      return retreat ? [{ href: `/retreats/${retreat.slug}`, kind: "Retreat", label: retreat.name }] : [];
    }),
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-navy">
        <div className="relative h-[52svh] min-h-[360px] w-full">
          <Photo
            id={article.image.id}
            alt={article.image.alt}
            eager
            sizes="100vw"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/35" aria-hidden />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy via-navy/40 to-transparent"
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-[1400px] px-5 pb-10 sm:px-8 lg:px-12">
            <p className="eyebrow rise flex items-center gap-3 text-gold">
              <span className="h-px w-8 bg-gold" aria-hidden />
              {article.category}
            </p>
            <h1 className="display rise-late mt-5 max-w-[22ch] text-[clamp(2rem,4.8vw,4.25rem)] text-ivory">
              {article.title}
            </h1>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-3">
              <p className="font-label text-[9px] uppercase tracking-[0.2em] text-navy/40">
                {article.readTime}
              </p>
              <p className="mt-1 font-display text-[1.05rem] italic text-gold-deep">
                Palawan Collective Journal
              </p>
              <Link
                href="/#journal"
                className="link-gold mt-5 inline-flex items-center gap-2"
              >
                ← All stories
              </Link>
            </div>

            <article className="lg:col-span-6">
              <p className="font-display text-[1.3rem] leading-[1.5] text-navy/80">
                {article.dek}
              </p>

              <div className="mt-8 space-y-6">
                {article.body.map((paragraph, index) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className={
                      index === 0
                        ? "text-[15.5px] leading-[1.8] text-navy/75 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[3.6rem] first-letter:leading-[0.8] first-letter:text-gold-deep"
                        : "text-[15.5px] leading-[1.8] text-navy/75"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <blockquote className="my-10 border-y border-gold/40 py-8">
                <p className="display text-[clamp(1.35rem,2.4vw,1.9rem)] italic leading-snug text-navy">
                  {article.pullQuote}
                </p>
              </blockquote>

              {connected.length > 0 ? (
                <div className="mt-8 border-t border-navy/12 pt-5">
                  <p className="eyebrow text-[8px] text-navy/40">Connected in the collection</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {connected.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-2 border border-navy/15 px-3 py-2 font-label text-[8px] uppercase tracking-[0.14em] text-navy/60 transition-colors duration-300 hover:border-gold hover:text-gold-deep"
                        >
                          {item.kind} · {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <p className="mt-10 border-t border-navy/12 pt-4 text-[11px] leading-relaxed text-navy/40">
                Destination imagery of Palawan. Property details and travel
                times are indicative and should be confirmed before travel.
              </p>
            </article>

            <aside className="lg:col-span-3">
              <div className="border border-navy/12 bg-sand/40 p-6">
                <p className="eyebrow text-[9px] text-navy/45">Planning a trip?</p>
                <p className="mt-3 text-[12.5px] leading-relaxed text-navy/65">
                  Our concierge team will shape a route around the places you
                  love most.
                </p>
                <Link href="/#enquire" className="btn btn-navy mt-5 w-full">
                  Enquire
                </Link>
              </div>
            </aside>
          </div>

          <div className="mt-16 grid gap-6 border-t border-navy/12 pt-8 md:grid-cols-2 lg:ml-auto lg:max-w-[66.666%]">
            {related.map((item) => (
              <article key={item.slug} className="flex gap-4">
                <Link
                  href={`/journal/${item.slug}`}
                  className="img-zoom relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl"
                >
                  <Photo
                    id={item.image.id}
                    alt={item.image.alt}
                    sizes="96px"
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div>
                  <p className="font-label text-[9px] uppercase tracking-[0.18em] text-navy/40">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-display text-[1.15rem] font-light leading-tight text-navy">
                    <Link
                      href={`/journal/${item.slug}`}
                      className="transition-colors duration-300 hover:text-gold-deep"
                    >
                      {item.title}
                    </Link>
                  </h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
