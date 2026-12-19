import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Globe,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Plane,
  UtensilsCrossed,
} from "lucide-react";
import type { Retreat } from "@/lib/retreats";
import type { ProfileLink, RetreatProfile } from "@/lib/profiles";

const rows: { key: keyof Pick<RetreatProfile, "accommodation" | "facilities" | "dining" | "access" | "contact">; label: string }[] = [
  { key: "accommodation", label: "Accommodation" },
  { key: "facilities", label: "Facilities" },
  { key: "dining", label: "Dining" },
  { key: "access", label: "Access & transport" },
  { key: "contact", label: "Contact" },
];

function LinkIcon({ kind }: { kind: ProfileLink["kind"] }) {
  const className = "h-3.5 w-3.5";
  if (kind === "email") return <Mail className={className} aria-hidden />;
  if (kind === "phone") return <Phone className={className} aria-hidden />;
  return <Globe className={className} aria-hidden />;
}

export function RetreatProfilePanel({
  retreat,
  profile,
  destinationName,
  journal,
}: {
  retreat: Retreat;
  profile: RetreatProfile;
  destinationName: string;
  journal: { slug: string; title: string; category: string }[];
}) {
  const verified = profile.links.filter((link) => link.verified);
  const pending = profile.links.length - verified.length;
  const hasDetails = rows.some((row) => profile[row.key].length > 0);
  const publicFacts = profile.facts.filter(
    (fact) => fact.status === "verified" || fact.status === "third_party",
  );
  const factGroups = [...new Set(publicFacts.map((fact) => fact.group))];

  return (
    <section id="property-profile" className="scroll-mt-20 border-t border-navy/10 bg-[#f1ece2] py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow flex items-center gap-3 text-gold-deep">
              <span className="h-px w-8 bg-gold" aria-hidden />
              Property profile
            </p>
            <h2 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.9rem)] text-navy">{retreat.name}</h2>
            <p className="mt-2 flex items-center gap-1.5 font-label text-[8.5px] uppercase tracking-[0.16em] text-navy/45">
              <MapPin className="h-3 w-3" aria-hidden /> {retreat.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {profile.lastVerified ? (
              <span className="inline-flex items-center gap-1.5 border border-forest/30 px-2.5 py-1.5 font-label text-[8px] uppercase tracking-[0.14em] text-forest">
                <Check className="h-3 w-3" aria-hidden /> Checked {profile.lastVerified}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 border border-gold/50 px-2.5 py-1.5 font-label text-[8px] uppercase tracking-[0.14em] text-gold-deep">
                Details pending verification
              </span>
            )}
            <Link
              href={`/destinations/${retreat.destinationSlug}`}
              className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/50 transition-colors hover:text-gold-deep"
            >
              ← {destinationName} destination
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            {hasDetails ? (
              <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {rows.map((row) =>
                  profile[row.key].length > 0 ? (
                    <div key={row.key}>
                      <p className="eyebrow text-[8px] text-navy/45">{row.label}</p>
                      <ul className="mt-2.5">
                        {profile[row.key].map((item) => (
                          <li key={item} className="flex gap-2.5 border-t border-navy/10 py-2 text-[12px] leading-relaxed text-navy/70">
                            <span className="mt-[7px] h-px w-3 shrink-0 bg-gold" aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null,
                )}
              </div>
            ) : (
              <div className="border border-dashed border-navy/20 bg-white/40 p-6">
                <p className="font-label text-[9px] uppercase tracking-[0.16em] text-navy/40">Editorial review queue</p>
                <p className="mt-2 max-w-lg text-[12px] leading-relaxed text-navy/55">
                  Verified accommodation, facilities, dining, access and contact
                  details for {retreat.name} have not been published yet. The
                  property profile is filled only from official sources and is
                  reviewed before it appears here.
                </p>
              </div>
            )}

            {publicFacts.length > 0 ? (
              <div className="mt-8">
                <p className="eyebrow text-[8px] text-navy/45">Property record</p>
                <div className="mt-3 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {factGroups.map((group) => (
                    <div key={group}>
                      <p className="font-label text-[8px] uppercase tracking-[0.16em] text-gold-deep">{group}</p>
                      <dl className="mt-2">
                        {publicFacts
                          .filter((fact) => fact.group === group)
                          .map((fact) => (
                            <div key={`${group}-${fact.label}`} className="border-t border-navy/10 py-2">
                              <dt className="flex items-center justify-between gap-3">
                                <span className="font-label text-[8.5px] uppercase tracking-[0.1em] text-navy/45">{fact.label}</span>
                                <span
                                  className={[
                                    "shrink-0 font-label text-[7px] uppercase tracking-[0.12em]",
                                    fact.status === "verified" ? "text-forest" : "text-gold-deep",
                                  ].join(" ")}
                                >
                                  {fact.status === "verified" ? "Verified" : "Third party"}
                                </span>
                              </dt>
                              <dd className="mt-1 text-[12px] leading-relaxed text-navy/70">{fact.value}</dd>
                              {fact.source || fact.checked ? (
                                <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                                  {fact.source ? (
                                    <a href={fact.source} target="_blank" rel="noreferrer" className="font-label text-[7px] uppercase tracking-[0.12em] text-navy/40 hover:text-gold-deep">
                                      Source ↗
                                    </a>
                                  ) : null}
                                  {fact.checked ? (
                                    <span className="font-label text-[7px] uppercase tracking-[0.12em] text-navy/30">Checked {fact.checked}</span>
                                  ) : null}
                                </dd>
                              ) : null}
                            </div>
                          ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {profile.sustainability.length > 0 ? (
              <div className="mt-8">
                <p className="eyebrow flex items-center gap-2 text-[8px] text-navy/45">
                  <Leaf className="h-3 w-3" aria-hidden /> Sustainability claims
                </p>
                <ul className="mt-3 space-y-2">
                  {profile.sustainability.map((entry) => (
                    <li key={entry.claim} className="flex items-start justify-between gap-4 border-t border-navy/10 py-2.5">
                      <span className="text-[12px] leading-relaxed text-navy/70">{entry.claim}</span>
                      <span
                        className={[
                          "shrink-0 font-label text-[7px] uppercase tracking-[0.12em]",
                          entry.evidence === "documented" ? "text-forest" : "text-gold-deep",
                        ].join(" ")}
                      >
                        {entry.evidence === "documented" ? "Documented" : "Unverified"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-4 lg:col-start-9">
            <div className="border border-navy/12 bg-white/60 p-5">
              <p className="eyebrow text-[8px] text-navy/45">Official &amp; verified links</p>
              {verified.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {verified.map((link) => (
                    <li key={`${link.kind}-${link.href}`}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-navy/15 bg-white px-3 py-2 font-label text-[8px] uppercase tracking-[0.14em] text-navy/70 transition-colors hover:border-gold hover:text-gold-deep"
                      >
                        <LinkIcon kind={link.kind} />
                        {link.label}
                        <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 border-l border-gold/70 pl-3 text-[11px] leading-relaxed text-navy/50">
                  Official website, social accounts and contact details are being
                  verified with the property. Unverified links are not shown.
                </p>
              )}
              {pending > 0 ? (
                <p className="mt-2 font-label text-[7.5px] uppercase tracking-[0.12em] text-gold-deep">
                  {pending} link{pending === 1 ? "" : "s"} awaiting editorial verification
                </p>
              ) : null}
            </div>

            {journal.length > 0 ? (
              <div>
                <p className="eyebrow text-[8px] text-navy/45">Related reading</p>
                <ul className="mt-2.5">
                  {journal.map((article) => (
                    <li key={article.slug} className="border-t border-navy/10 py-2.5">
                      <Link href={`/journal/${article.slug}`} className="group flex items-baseline justify-between gap-3">
                        <span className="font-display text-[1rem] leading-snug text-navy group-hover:text-gold-deep">{article.title}</span>
                        <span className="shrink-0 font-label text-[7px] uppercase tracking-[0.14em] text-navy/35">{article.category}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {profile.sources.length > 0 ? (
              <details className="border-t border-navy/15 pt-4">
                <summary className="cursor-pointer list-none font-label text-[8.5px] uppercase tracking-[0.16em] text-navy/50 transition-colors hover:text-gold-deep">
                  <BookOpen className="mr-2 inline h-3 w-3" aria-hidden />
                  Sources · {profile.sources.length} references
                </summary>
                <ul className="mt-3 space-y-2">
                  {profile.sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noreferrer" className="block text-[11px] leading-snug text-navy/60 hover:text-gold-deep">
                        {source.title}
                        <span className="mt-0.5 block font-label text-[7px] uppercase tracking-[0.12em] text-navy/35">{source.publisher} ↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}

            <p className="border-t border-navy/15 pt-4 text-[10px] leading-relaxed text-navy/40">
              <Plane className="mr-1.5 inline h-3 w-3" aria-hidden />
              <UtensilsCrossed className="mr-1.5 inline h-3 w-3" aria-hidden />
              Facilities, dining and access are indicative until confirmed directly
              with the property.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
