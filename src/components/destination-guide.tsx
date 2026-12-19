import type { Destination } from "@/lib/destinations";
import type { DestinationGuide } from "@/lib/destination-guides";

export function DestinationGuideSections({
  destination,
  guide,
}: {
  destination: Destination;
  guide: DestinationGuide;
}) {
  const anchors = [
    { href: "#place-story", label: "The story" },
    { href: "#local-communities", label: "Communities" },
    { href: "#local-sights", label: "Places to see" },
    { href: "#guide-sources", label: "Sources" },
  ];

  return (
    <section
      id="destination-guide"
      className="scroll-mt-20 border-t border-navy/10 bg-[#f1ece2] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-navy/50">
              <span className="h-px w-8 bg-gold" aria-hidden />
              A deeper field guide
            </p>
            <h2 className="display mt-5 text-[clamp(2rem,4vw,3.5rem)] text-navy">
              {guide.title}
            </h2>
          </div>
          <p className="max-w-xl text-[14px] leading-relaxed text-navy/65 lg:col-span-4 lg:col-start-9">
            {guide.standfirst}
          </p>
        </div>

        <nav
          aria-label={`${destination.name} guide contents`}
          className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-y border-navy/15 py-3"
        >
          {anchors.map((anchor, index) => (
            <a
              key={anchor.href}
              href={anchor.href}
              className="font-label text-[9px] uppercase tracking-[0.18em] text-navy/55 transition-colors duration-300 hover:text-gold-deep"
            >
              <span className="mr-2 text-gold-deep">0{index + 1}</span>
              {anchor.label}
            </a>
          ))}
        </nav>

        <div id="place-story" className="scroll-mt-24 pt-12 lg:pt-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-3">
              <p className="eyebrow text-[9px] text-gold-deep">Place & memory</p>
              <h3 className="display mt-4 text-[2rem] font-light leading-tight text-navy sm:text-[2.4rem]">
                A landscape
                <br />
                <em className="italic">with a past.</em>
              </h3>
              <p className="mt-4 text-[12.5px] leading-relaxed text-navy/55">
                A few chapters from the longer story of {destination.name}.
              </p>
            </div>

            <div className="lg:col-span-8 lg:col-start-5">
              <ol className="space-y-0">
                {guide.chapters.map((chapter, index) => (
                  <li
                    key={chapter.title}
                    className="po-row grid gap-3 sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-6"
                  >
                    <span className="font-display text-[1.25rem] font-light leading-none text-gold-deep">
                      0{index + 1}
                    </span>
                    <div>
                      <h4 className="font-display text-[1.45rem] font-light leading-tight text-navy sm:text-[1.7rem]">
                        {chapter.title}
                      </h4>
                      <div className="mt-3 max-w-3xl space-y-4">
                        {chapter.body.map((paragraph) => (
                          <p
                            key={paragraph.slice(0, 48)}
                            className="text-[14px] leading-[1.8] text-navy/70 sm:text-[14.5px]"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div
          id="local-communities"
          className="scroll-mt-24 mt-12 border-t border-navy/15 pt-10 lg:mt-16 lg:pt-14"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow text-[9px] text-gold-deep">
                Barangays · island communities · local names
              </p>
              <h3 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.75rem)] leading-tight text-navy">
                The place is made
                <br />
                <em className="italic">of many places.</em>
              </h3>
              <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-navy/60">
                These community notes are not resort descriptions. They give
                context to the coast, the people and the places visitors may
                encounter.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {guide.communities.map((community, index) => (
                  <article key={community.name} className="po-row">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-display text-[1.3rem] font-light leading-tight text-navy">
                        {community.name}
                      </h4>
                      <span className="font-label text-[8px] tracking-[0.14em] text-gold-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="eyebrow mt-1.5 text-[8px] text-navy/40">
                      {community.kind}
                    </p>
                    <p className="mt-3 text-[12.5px] leading-relaxed text-navy/65">
                      {community.story}
                    </p>
                        {community.sights && community.sights.length > 0 ? (
                      <p className="mt-3 border-l border-gold/70 pl-3 text-[10.5px] leading-relaxed text-navy/50">
                        {community.sights.join(" · ")}
                      </p>
                    ) : null}
                    <a
                      href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(`${community.name}, ${destination.name}, Palawan, Philippines`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-2 font-label text-[8px] uppercase tracking-[0.16em] text-navy/45 transition-colors duration-300 hover:text-gold-deep"
                    >
                      Find this community on map <span aria-hidden>↗</span>
                    </a>
                  </article>
                ))}
              </div>

              {guide.barangays && guide.barangays.length > 0 ? (
                <details className="mt-3 border-t border-navy/15 pt-4">
                  <summary className="cursor-pointer list-none font-label text-[9px] uppercase tracking-[0.18em] text-navy/55 transition-colors duration-300 hover:text-gold-deep">
                    <span className="mr-2 text-gold-deep">＋</span>
                    Official barangay directory · {guide.barangays.length} listed
                  </summary>
                  <div className="mt-4">
                    <p className="max-w-2xl text-[11px] leading-relaxed text-navy/50">
                      {guide.barangayContext}
                    </p>
                    <ul className="po-stack mt-4 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-4">
                      {guide.barangays.map((barangay) => (
                        <li
                          key={barangay}
                          className="font-label text-[9px] uppercase tracking-[0.12em] text-navy/60"
                        >
                          {barangay}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ) : null}
            </div>
          </div>
        </div>

        <div
          id="local-sights"
          className="scroll-mt-24 mt-12 border-t border-navy/15 pt-10 lg:mt-16 lg:pt-14"
        >
          <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[9px] text-gold-deep">What this place is known for</p>
              <h3 className="display mt-4 text-[clamp(1.8rem,3.4vw,2.75rem)] text-navy">
                Sights with a story.
              </h3>
            </div>
            <p className="max-w-lg text-[12px] leading-relaxed text-navy/55 lg:col-span-4 lg:col-start-9">
              Protected places and community sites have their own access rules.
              We list no unverified hours or entry prices; check current local
              guidance before travelling.
            </p>
          </div>

          <div className="mt-8 grid gap-x-8 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {guide.sights.map((sight, index) => {
              const query = encodeURIComponent(
                `${sight.name}, ${sight.community}, ${destination.name}, Palawan, Philippines`,
              );
              return (
                <article key={sight.name} className="group po-row">
                  <p className="eyebrow flex items-center gap-2 text-[8px] text-gold-deep">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span className="h-px w-4 bg-gold/60" aria-hidden />
                    {sight.kind}
                  </p>
                  <h4 className="mt-3 font-display text-[1.35rem] font-light leading-tight text-navy">
                    {sight.name}
                  </h4>
                  <p className="mt-1 font-label text-[8px] uppercase tracking-[0.16em] text-navy/40">
                    {sight.community}
                  </p>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-navy/65">
                    {sight.story}
                  </p>
                  {sight.note ? (
                    <p className="mt-3 border-l border-gold/70 pl-3 text-[10.5px] leading-relaxed text-navy/50">
                      {sight.note}
                    </p>
                  ) : null}
                  <a
                    href={`https://www.openstreetmap.org/search?query=${query}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 font-label text-[8.5px] uppercase tracking-[0.17em] text-navy/55 transition-colors duration-300 hover:text-gold-deep"
                  >
                    Find on OpenStreetMap <span aria-hidden>↗</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>

        <div
          id="guide-sources"
          className="scroll-mt-24 mt-10 border-t border-navy/15 pt-6"
        >
          <details>
            <summary className="cursor-pointer list-none font-label text-[9px] uppercase tracking-[0.18em] text-navy/50 transition-colors duration-300 hover:text-gold-deep">
              <span className="mr-2 text-gold-deep">＋</span>
              Sources & further reading · {guide.sources.length} references
            </summary>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {guide.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block border-t border-navy/10 pt-3 transition-colors duration-300 hover:border-gold"
                  >
                    <span className="block font-display text-[1rem] leading-snug text-navy">
                      {source.title}
                    </span>
                    <span className="eyebrow mt-1 block text-[7.5px] text-navy/40">
                      {source.publisher} ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
          <p className="mt-5 max-w-3xl text-[10.5px] leading-relaxed text-navy/40">
            Historical accounts and local place-name stories can differ. Where
            a detail comes from a community profile or oral-history account, it
            is presented as such rather than as a settled fact. Sight access,
            permits, tours and transport are subject to local rules and current
            conditions.
          </p>
        </div>
      </div>
    </section>
  );
}
