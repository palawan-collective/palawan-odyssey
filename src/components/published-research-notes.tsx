import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { editorialResearch } from "@/db/schema";

export async function PublishedResearchNotes({
  targetKind,
  targetSlug,
}: {
  targetKind: "destination" | "retreat";
  targetSlug: string;
}) {
  let rows: (typeof editorialResearch.$inferSelect)[] = [];
  try {
    rows = await db
      .select()
      .from(editorialResearch)
      .where(
        and(
          eq(editorialResearch.targetKind, targetKind),
          eq(editorialResearch.targetSlug, targetSlug),
          eq(editorialResearch.status, "published"),
        ),
      )
      .orderBy(desc(editorialResearch.reviewedAt))
      .limit(4);
  } catch (error) {
    // The public page still works if the editorial database is temporarily down.
    console.error("Could not load approved research notes", error);
    return null;
  }

  if (rows.length === 0) return null;

  return (
    <section className="border-t border-navy/10 bg-ivory py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-navy/50">
              <span className="h-px w-8 bg-gold" aria-hidden />
              Field Notes · Human Reviewed
            </p>
            <h2 className="display mt-4 text-[clamp(1.9rem,3.5vw,3rem)] text-navy">
              More to know.
            </h2>
          </div>
          <p className="max-w-lg text-[12px] leading-relaxed text-navy/55 lg:col-span-4 lg:col-start-9">
            New research is reviewed and cited before it appears here. These
            notes do not indicate availability, booking status or current
            operating conditions.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {rows.map((row) => {
            const verifiedCitations = row.content.citations.filter(
              (citation) => citation.sourceType === "web-search" || citation.sourceType === "editor-provided",
            );
            return (
            <article
              key={row.reference}
              className="border-t border-navy/15 pt-5 lg:pt-6"
            >
              <p className="eyebrow text-[8px] text-gold-deep">
                {row.reviewedAt
                  ? `Reviewed ${new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(row.reviewedAt)}`
                  : "Reviewed field note"}
              </p>
              <h3 className="mt-2 font-display text-[1.55rem] font-light leading-tight text-navy">
                {row.content.headline}
              </h3>
              {row.content.overview ? (
                <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-navy/70">
                  {row.content.overview}
                </p>
              ) : null}

              {row.content.historyNotes.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {row.content.historyNotes.slice(0, 3).map((note, index) => (
                    <li key={`${note.title}-${index}`} className="border-l border-gold/60 pl-4">
                      <p className="font-display text-[1.08rem] leading-tight text-navy">
                        {note.title}
                      </p>
                      <p className="mt-1 text-[12px] leading-relaxed text-navy/60">
                        {note.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : null}

              {row.content.places.length > 0 ? (
                <div className="mt-4 border-t border-navy/10 pt-3">
                  <p className="eyebrow text-[8px] text-navy/40">Places to know</p>
                  <ul className="mt-2 space-y-2">
                    {row.content.places.slice(0, 4).map((place) => (
                      <li key={`${place.name}-${place.barangay ?? ""}`} className="text-[12px] leading-relaxed text-navy/65">
                        <span className="font-medium text-navy">{place.name}</span>
                        {place.barangay ? <span className="text-navy/40"> · {place.barangay}</span> : null}
                        <span> — {place.whyItMatters}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {row.content.retreatFacts.length > 0 ? (
                <ul className="mt-4 grid gap-2 border-t border-navy/10 pt-3 sm:grid-cols-2">
                  {row.content.retreatFacts.slice(0, 4).map((fact) => (
                    <li key={`${fact.label}-${fact.value}`} className="text-[11.5px] leading-relaxed text-navy/65">
                      <span className="font-label text-[8px] uppercase tracking-[0.14em] text-gold-deep">
                        {fact.label}: 
                      </span>
                      {fact.value}
                    </li>
                  ))}
                </ul>
              ) : null}

              {verifiedCitations.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-navy/10 pt-3">
                  {verifiedCitations.slice(0, 4).map((citation) => (
                    <a
                      key={citation.url}
                      href={citation.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/45 transition-colors duration-300 hover:text-gold-deep"
                    >
                      {citation.publisher || citation.title} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
