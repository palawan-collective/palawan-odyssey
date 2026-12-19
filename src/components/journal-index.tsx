import Link from "next/link";
import { Photo } from "@/components/photo";
import type { SiteContent } from "@/lib/site-content";
import type { JournalArticle } from "@/lib/journal";

type JournalConfig = SiteContent["journalSection"];

function Meta({ article }: { article: JournalArticle }) {
  return (
    <p className="font-label text-[9px] uppercase tracking-[0.2em] text-navy/40">
      {article.category} <span className="mx-2 text-gold">·</span>{article.readTime}
    </p>
  );
}

export function JournalIndex({ config, articles }: { config: JournalConfig; articles: JournalArticle[] }) {
  const feature = articles[0];
  const rest = articles.slice(1);

  return (
    <section id="journal" className="scroll-mt-20 bg-ivory py-20 lg:py-28">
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
            {feature ? (
              <Link href={`/journal/${feature.slug}`} className="link-gold mt-4 inline-flex items-center gap-2">
                {config.latestLabel}<span aria-hidden>→</span>
              </Link>
            ) : null}
          </div>
        </div>

        {feature ? (
          <>
            <article className="mt-12 grid gap-8 border-t border-navy/15 pt-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <Link href={`/journal/${feature.slug}`} className="img-zoom relative block aspect-[16/10] overflow-hidden rounded-xl lg:col-span-7">
                <Photo id={feature.image.id} alt={feature.image.alt} sizes="(max-width: 1024px) 100vw, 55vw" className="h-full w-full object-cover" />
              </Link>
              <div className="lg:col-span-4 lg:col-start-9">
                <Meta article={feature} />
                <h3 className="display mt-4 text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.1] text-navy">
                  <Link href={`/journal/${feature.slug}`} className="transition-colors duration-300 hover:text-gold-deep">{feature.title}</Link>
                </h3>
                <p className="mt-4 text-[13.5px] leading-relaxed text-navy/65">{feature.dek}</p>
                <Link href={`/journal/${feature.slug}`} className="link-gold mt-6 inline-flex items-center gap-2">Read the story<span aria-hidden>→</span></Link>
              </div>
            </article>

            <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
              {rest.map((article) => (
                <article key={article.slug}>
                  <Link href={`/journal/${article.slug}`} className="img-zoom relative block aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[3/4]">
                    <Photo id={article.image.id} alt={article.image.alt} sizes="(max-width: 640px) 100vw, 25vw" className="h-full w-full object-cover" />
                  </Link>
                  <div className="mt-4 border-t border-navy/15 pt-3">
                    <Meta article={article} />
                    <h3 className="mt-2 font-display text-[1.35rem] font-light leading-[1.15] text-navy">
                      <Link href={`/journal/${article.slug}`} className="transition-colors duration-300 hover:text-gold-deep">{article.title}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-navy/55">{article.dek}</p>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-10 border-t border-navy/15 pt-6 text-[13px] text-navy/50">New stories from the islands are being prepared.</p>
        )}
      </div>
    </section>
  );
}
