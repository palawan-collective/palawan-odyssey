import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Compass,
  Globe,
  Mail,
  MapPin,
  Phone,
  Share2,
  Store,
  Waves,
} from "lucide-react";
import { Photo } from "@/components/photo";
import type { Destination } from "@/lib/destinations";
import type { DestinationGuide } from "@/lib/destination-guides";
import { photographs } from "@/lib/images";
import type { DestinationProfile, ProfileLink } from "@/lib/profiles";
import type { Retreat } from "@/lib/retreats";

type JournalLink = { slug: string; title: string; category: string };

const photoById = new Map(Object.values(photographs).map((photo) => [photo.id, photo]));

function LinkIcon({ kind }: { kind: ProfileLink["kind"] }) {
  const className = "h-3.5 w-3.5";
  if (kind === "email") return <Mail className={className} aria-hidden />;
  if (kind === "phone") return <Phone className={className} aria-hidden />;
  if (kind === "website") return <Globe className={className} aria-hidden />;
  if (kind === "other") return <Globe className={className} aria-hidden />;
  return <Share2 className={className} aria-hidden />;
}

function OfficialLinks({ links }: { links: ProfileLink[] }) {
  const verified = links.filter((link) => link.verified);
  const pending = links.length - verified.length;

  return (
    <div>
      <p className="eyebrow text-[8px] text-navy/45">Official &amp; verified links</p>
      {verified.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-2">
          {verified.map((link) => (
            <li key={`${link.kind}-${link.href}`}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-navy/15 bg-white/60 px-3 py-2 font-label text-[8.5px] uppercase tracking-[0.16em] text-navy/70 transition-colors duration-300 hover:border-gold hover:text-gold-deep"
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
          Official website and social accounts are still being verified. We do
          not show unverified links.
        </p>
      )}
      {pending > 0 ? (
        <p className="mt-2 font-label text-[8px] uppercase tracking-[0.14em] text-gold-deep">
          {pending} link{pending === 1 ? "" : "s"} awaiting editorial verification
        </p>
      ) : null}
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="eyebrow text-[8px] text-navy/45">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[12px] leading-relaxed text-navy/70">
            <span className="mt-[7px] h-px w-3 shrink-0 bg-gold" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DestinationProfileCard({
  destination,
  guide,
  profile,
  retreats,
  journal,
}: {
  destination: Destination;
  guide?: DestinationGuide;
  profile: DestinationProfile;
  retreats: Retreat[];
  journal: JournalLink[];
}) {
  const { lat, lng } = destination.coords;
  const bbox = `${(lng - 0.06).toFixed(4)}%2C${(lat - 0.04).toFixed(4)}%2C${(lng + 0.06).toFixed(4)}%2C${(lat + 0.04).toFixed(4)}`;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
  const gallery = profile.gallery
    .map((id) => photoById.get(id))
    .filter((photo): photo is NonNullable<typeof photo> => Boolean(photo));
  const attractions = guide?.sights.map((sight) => sight.name) ?? destination.experiences;
  const sources = [
    ...(guide?.sources ?? []),
    ...profile.sources,
  ].filter((source, index, all) => all.findIndex((item) => item.href === source.href) === index);

  return (
    <section id="destination-card" className="scroll-mt-20 border-t border-navy/10 bg-sand/30 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3 text-gold-deep">
              <span className="h-px w-8 bg-gold" aria-hidden />
              The destination card
            </p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.5rem)] text-navy">{destination.name}</h2>
            <p className="mt-2 font-display text-[1.1rem] italic text-navy/60">{destination.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {profile.lastVerified ? (
              <span className="inline-flex items-center gap-1.5 border border-forest/30 px-2.5 py-1.5 font-label text-[8px] uppercase tracking-[0.14em] text-forest">
                <Check className="h-3 w-3" aria-hidden /> Checked {profile.lastVerified}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 border border-gold/50 px-2.5 py-1.5 font-label text-[8px] uppercase tracking-[0.14em] text-gold-deep">
                Links pending verification
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 font-label text-[8px] uppercase tracking-[0.14em] text-navy/45">
              <MapPin className="h-3 w-3" aria-hidden />
              {destination.region}
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            {gallery.length > 0 ? (
              <div className="grid grid-cols-4 gap-3">
                <figure className="img-zoom relative col-span-4 aspect-[16/9] overflow-hidden rounded-xl bg-sand">
                  <Photo id={gallery[0].id} alt={gallery[0].alt} sizes="(max-width: 1024px) 100vw, 55vw" className="h-full w-full object-cover" />
                </figure>
                {gallery.slice(1, 3).map((photo) => (
                  <figure key={photo.id} className="img-zoom relative col-span-2 aspect-[4/3] overflow-hidden rounded-xl bg-sand">
                    <Photo id={photo.id} alt={photo.alt} sizes="(max-width: 1024px) 50vw, 27vw" className="h-full w-full object-cover" />
                  </figure>
                ))}
              </div>
            ) : null}
            {gallery.length > 0 ? (
              <p className="mt-3 text-[10px] leading-relaxed text-navy/40">
                Gallery images are destination imagery of Palawan, never presented as
                a photograph of a named property.
              </p>
            ) : null}

            <div className="mt-9 grid gap-7 sm:grid-cols-2">
              <div>
                <p className="eyebrow flex items-center gap-2 text-[8px] text-navy/45">
                  <Compass className="h-3 w-3" aria-hidden /> Attractions
                </p>
                <ul className="mt-3 space-y-2">
                  {attractions.slice(0, 8).map((item) => (
                    <li key={item} className="border-t border-navy/10 pt-2 text-[12.5px] leading-snug text-navy/75">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow flex items-center gap-2 text-[8px] text-navy/45">
                  <Waves className="h-3 w-3" aria-hidden /> Recommended experiences
                </p>
                <ul className="mt-3 space-y-2">
                  {destination.experiences.map((item) => (
                    <li key={item} className="border-t border-navy/10 pt-2 text-[12.5px] leading-snug text-navy/75">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {profile.businesses.length > 0 ? (
              <div className="mt-9">
                <p className="eyebrow flex items-center gap-2 text-[8px] text-navy/45">
                  <Store className="h-3 w-3" aria-hidden /> Local businesses &amp; hospitality
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {profile.businesses.map((business) => (
                    <article key={business.name} className="border border-navy/12 bg-white/50 p-4">
                      <p className="font-display text-[1.1rem] leading-tight text-navy">{business.name}</p>
                      {business.kind ? <p className="eyebrow mt-1 text-[7.5px] text-gold-deep">{business.kind}</p> : null}
                      {business.note ? <p className="mt-2 text-[11.5px] leading-relaxed text-navy/60">{business.note}</p> : null}
                      {business.href ? (
                        <a href={business.href} target="_blank" rel="noreferrer" className="link-gold mt-2 inline-flex items-center gap-1.5 !text-[8px]">
                          Visit <ArrowUpRight className="h-3 w-3" aria-hidden />
                        </a>
                      ) : null}
                    </article>
                  ))}
                </div>
              </div>
            ) : null}

            {retreats.length > 0 ? (
              <div className="mt-9">
                <p className="eyebrow text-[8px] text-navy/45">Retreats in this destination</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {retreats.map((retreat) => (
                    <Link
                      key={retreat.slug}
                      href={`/retreats/${retreat.slug}`}
                      className="group flex items-center gap-3 border border-navy/12 bg-white/50 p-3 transition-colors duration-300 hover:border-gold"
                    >
                      <span className="relative aspect-square w-14 shrink-0 overflow-hidden rounded-lg bg-sand">
                        <Photo id={retreat.image.id} alt={retreat.image.alt} sizes="56px" className="h-full w-full object-cover" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-display text-[1rem] leading-tight text-navy group-hover:text-gold-deep">{retreat.name}</span>
                        <span className="mt-0.5 block truncate font-label text-[7.5px] uppercase tracking-[0.12em] text-navy/40">{retreat.positioning}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="space-y-7 lg:col-span-4 lg:col-start-9">
            <div className="border border-navy/12 bg-white/60 p-5">
              <p className="eyebrow text-[8px] text-navy/45">At a glance</p>
              <dl className="mt-3 space-y-2.5 text-[12px]">
                <div className="flex justify-between gap-4 border-t border-navy/10 pt-2.5">
                  <dt className="text-navy/45">Coordinates</dt>
                  <dd className="font-label tracking-[0.06em] text-navy/75">{lat.toFixed(3)}° N · {lng.toFixed(3)}° E</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-navy/10 pt-2.5">
                  <dt className="text-navy/45">Signature route</dt>
                  <dd className="text-navy/75">{destination.onRoute ? "On the 14-day passage" : "Beyond the route"}</dd>
                </div>
                {guide?.barangays ? (
                  <div className="flex justify-between gap-4 border-t border-navy/10 pt-2.5">
                    <dt className="text-navy/45">Barangays listed</dt>
                    <dd className="text-navy/75">{guide.barangays.length}</dd>
                  </div>
                ) : null}
                {profile.bestSeason ? (
                  <div className="flex justify-between gap-4 border-t border-navy/10 pt-2.5">
                    <dt className="flex items-center gap-1.5 text-navy/45"><CalendarDays className="h-3 w-3" aria-hidden /> Season</dt>
                    <dd className="text-right text-navy/75">{profile.bestSeason}</dd>
                  </div>
                ) : null}
              </dl>
              <OfficialLinks links={profile.links} />
            </div>

            <div className="overflow-hidden rounded-xl border border-navy/12 bg-white/60">
              <iframe
                title={`Map of ${destination.name}, Palawan`}
                src={mapSrc}
                loading="lazy"
                className="h-56 w-full border-0"
              />
              <a
                href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=12/${lat}/${lng}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 border-t border-navy/10 px-4 py-2.5 font-label text-[8px] uppercase tracking-[0.14em] text-navy/50 transition-colors hover:text-gold-deep"
              >
                Open in OpenStreetMap <ArrowUpRight className="h-3 w-3" aria-hidden />
              </a>
            </div>

            <InfoList title="Getting there" items={profile.transport} />
            <InfoList title="Visitor notes" items={[...profile.visitorInfo, ...(guide ? [guide.travelerNote] : [])]} />

            {journal.length > 0 ? (
              <div>
                <p className="eyebrow text-[8px] text-navy/45">Read more</p>
                <ul className="mt-3">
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

            {sources.length > 0 ? (
              <details className="border-t border-navy/15 pt-4">
                <summary className="cursor-pointer list-none font-label text-[8.5px] uppercase tracking-[0.16em] text-navy/50 transition-colors hover:text-gold-deep">
                  <BookOpen className="mr-2 inline h-3 w-3" aria-hidden />
                  Sources · {sources.length} references
                </summary>
                <ul className="mt-3 space-y-2">
                  {sources.map((source) => (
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
          </aside>
        </div>
      </div>
    </section>
  );
}
