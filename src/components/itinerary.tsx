"use client";

import { useState } from "react";
import { Photo } from "@/components/photo";
import { type JourneyStop } from "@/lib/journey";
import type { SiteContent } from "@/lib/site-content";

type JourneyConfig = SiteContent["journey"];

function StopPanel({
  stop,
  panelId,
  compact = false,
}: {
  stop: JourneyStop;
  panelId: string;
  compact?: boolean;
}) {
  return (
    <div
      id={panelId}
      role="region"
      aria-label={`${stop.name} itinerary`}
      className={`grid gap-7 ${
        compact ? "grid-cols-1" : "lg:grid-cols-2 lg:gap-12"
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-navy-soft">
        <Photo
          id={stop.image.id}
          alt={stop.image.alt}
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="h-full w-full object-cover"
        />
      </div>

      <div>
        <p className="eyebrow text-[10px] text-gold">
          {stop.days} · {stop.name}
        </p>
        <h3 className="display mt-3 text-[1.9rem] font-light leading-tight text-ivory sm:text-[2.25rem]">
          {stop.title}
        </h3>
        <p className="mt-2 font-display text-[1.05rem] italic text-ivory/55">
          Base: {stop.base}
        </p>
        <p className="mt-4 max-w-md text-[13px] leading-relaxed text-ivory/60">
          {stop.intro}
        </p>

        <ol className="mt-6">
          {stop.dayList.map((day) => (
            <li
              key={day.day}
              className="flex gap-4 border-t border-ivory/12 py-3.5"
            >
              <span className="w-8 shrink-0 font-display text-[1.05rem] leading-none text-gold">
                {String(day.day).padStart(2, "0")}
              </span>
              <div>
                <p className="font-label text-[10px] uppercase tracking-[0.18em] text-ivory/85">
                  {day.title}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ivory/55">
                  {day.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-5 flex flex-wrap gap-2">
          {stop.experienceTags.map((tag) => (
            <span
              key={tag}
              className="border border-ivory/20 px-3 py-1 font-label text-[9px] uppercase tracking-[0.16em] text-ivory/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Itinerary({ config }: { config: JourneyConfig }) {
  const [active, setActive] = useState(0);
  const journeyStops = config.stops;
  const journeyFacts = config.facts;
  const current = journeyStops[active];

  return (
    <section
      id="journey"
      className="scroll-mt-20 bg-navy py-20 text-ivory lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="h-px w-8 bg-gold/60" aria-hidden />
              {config.eyebrow}
            </p>
            <h2 className="display mt-6 text-[clamp(2.25rem,4.4vw,4rem)] text-ivory">
              {config.title}
            </h2>
            <p className="mt-3 font-display text-[clamp(1.1rem,1.8vw,1.5rem)] italic leading-snug text-ivory/65">
              {config.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[13.5px] leading-relaxed text-ivory/55">
              {config.introduction}
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ivory/15 pt-5">
              {journeyFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-label text-[9px] uppercase tracking-[0.2em] text-ivory/40">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-[1.05rem] text-ivory/85">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="mt-14 hidden lg:block">
          <div className="relative grid grid-cols-4 gap-6">
            <span
              className="absolute left-0 right-0 top-[17px] h-px bg-ivory/15"
              aria-hidden
            />
            {journeyStops.map((stop, index) => {
              const isActive = index === active;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={isActive}
                  className="group relative text-left"
                >
                  <span
                    className={[
                      "relative z-10 flex h-9 w-9 items-center justify-center rounded-full border font-label text-[11px] transition-all duration-500",
                      isActive
                        ? "border-gold bg-gold text-navy"
                        : "border-ivory/30 bg-navy text-ivory/55 group-hover:border-gold/60 group-hover:text-gold",
                    ].join(" ")}
                  >
                    {stop.id}
                  </span>
                  <span className="mt-5 block font-label text-[9px] uppercase tracking-[0.2em] text-ivory/40">
                    {stop.days}
                  </span>
                  <span
                    className={[
                      "mt-1 block font-display text-[1.6rem] font-light leading-tight transition-colors duration-300",
                      isActive ? "text-ivory" : "text-ivory/55 group-hover:text-ivory/80",
                    ].join(" ")}
                  >
                    {stop.name}
                  </span>
                  <span className="mt-1 block font-display text-[0.95rem] italic text-ivory/40">
                    {stop.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-12">
            <StopPanel stop={current} panelId={`stop-${current.id}`} />
          </div>
        </div>

        {/* Mobile / tablet: vertical timeline */}
        <div className="mt-12 lg:hidden">
          <ol className="relative">
            <span
              className="absolute bottom-4 left-[17px] top-4 w-px bg-ivory/15"
              aria-hidden
            />
            {journeyStops.map((stop, index) => {
              const isActive = index === active;
              return (
                <li key={stop.id} className="relative pb-8 pl-12 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-expanded={isActive}
                    aria-controls={`stop-${stop.id}`}
                    className={[
                      "absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border font-label text-[11px] transition-all duration-500",
                      isActive
                        ? "border-gold bg-gold text-navy"
                        : "border-ivory/30 bg-navy text-ivory/55",
                    ].join(" ")}
                  >
                    {stop.id}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-expanded={isActive}
                    aria-controls={`stop-${stop.id}`}
                    className="block w-full text-left"
                  >
                    <span className="block font-label text-[9px] uppercase tracking-[0.2em] text-ivory/40">
                      {stop.days}
                    </span>
                    <span className="mt-1 flex items-baseline justify-between gap-3">
                      <span className="font-display text-[1.7rem] font-light leading-tight text-ivory">
                        {stop.name}
                      </span>
                      <span
                        aria-hidden
                        className={[
                          "font-display text-xl leading-none text-gold transition-transform duration-300",
                          isActive ? "rotate-45" : "",
                        ].join(" ")}
                      >
                        +
                      </span>
                    </span>
                    <span className="mt-1 block font-display text-[1rem] italic text-ivory/45">
                      {stop.title}
                    </span>
                  </button>

                  {isActive ? (
                    <div className="mt-5">
                      <StopPanel
                        stop={stop}
                        panelId={`stop-${stop.id}`}
                        compact
                      />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ivory/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-[12px] leading-relaxed text-ivory/45">
            {config.routeNote}
          </p>
          <a href="#enquire" className="btn btn-gold self-start sm:self-auto">
            {config.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
