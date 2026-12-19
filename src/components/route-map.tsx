"use client";

import { useMemo, useState } from "react";
import { MapView } from "@/components/map/map-view";
import type { Destination } from "@/lib/destinations";
import type { JourneyStop } from "@/lib/journey";
import type { SiteContent } from "@/lib/site-content";

type RouteMapConfig = SiteContent["routeMap"];

export function RouteMap({
  config,
  destinationsData,
  stops,
}: {
  config: RouteMapConfig;
  destinationsData: Destination[];
  stops: JourneyStop[];
}) {
  const signature = config.signatureRoute.filter((slug) => destinationsData.some((destination) => destination.slug === slug));
  const [selected, setSelected] = useState<string[]>(signature);
  const [focusToken, setFocusToken] = useState(0);
  const [fitToken, setFitToken] = useState(0);

  const ordered = useMemo(
    () => selected
      .map((slug) => destinationsData.find((destination) => destination.slug === slug))
      .filter(Boolean) as Destination[],
    [selected, destinationsData],
  );

  function toggle(slug: string) {
    const alreadySelected = selected.includes(slug);
    setSelected((current) => current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [...current, slug]);
    if (!alreadySelected) setFocusToken((token) => token + 1);
  }

  function setSignature() {
    setSelected(signature);
    setFitToken((token) => token + 1);
  }

  return (
    <section id="route-map" className="scroll-mt-20 bg-ivory py-20 lg:py-28" aria-labelledby="route-map-heading">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <div className="order-1 lg:col-span-5 lg:row-start-1">
            <p className="eyebrow flex items-center gap-3 text-navy/50"><span className="h-px w-8 bg-gold" aria-hidden />{config.eyebrow}</p>
            <h2 id="route-map-heading" className="display mt-6 text-[clamp(2.25rem,4.4vw,3.75rem)] text-navy">
              {config.titleLines[0]}<br /><em className="italic">{config.titleLines[1]}</em>
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-navy/65">{config.introduction}</p>

            <div className="mt-8 border-t border-navy/15 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow text-[9px] text-navy/45">Your journey · {ordered.length} {ordered.length === 1 ? "stop" : "stops"}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <button type="button" onClick={setSignature} className="link-gold text-[9px] tracking-[0.18em]">Signature route</button>
                  <button type="button" onClick={() => setSelected([])} className="font-label text-[9px] uppercase tracking-[0.18em] text-navy/45 transition-colors duration-300 hover:text-navy">Clear</button>
                  <button type="button" onClick={() => setFitToken((token) => token + 1)} className="font-label text-[9px] uppercase tracking-[0.18em] text-navy/45 transition-colors duration-300 hover:text-navy">Fit route</button>
                </div>
              </div>
              {ordered.length > 1 ? (
                <p className="mt-3 font-display text-[1.05rem] leading-snug text-gold-deep">{ordered.map((destination) => destination.name).join(" → ")}</p>
              ) : (
                <p className="mt-3 text-[12px] leading-relaxed text-navy/45">Select at least two destinations to draw a route.</p>
              )}
            </div>

          </div>

          <div className="order-3 lg:col-span-5 lg:row-start-2">
            <ul className="flex-1">
              {destinationsData.map((destination) => {
                const active = selected.includes(destination.slug);
                const order = selected.indexOf(destination.slug);
                const stop = stops.find((item) => item.destinationSlug === destination.slug);
                return (
                  <li key={destination.slug} className="border-b border-navy/10">
                    <button type="button" onClick={() => toggle(destination.slug)} aria-pressed={active} className="group flex w-full items-center gap-4 py-3 text-left">
                      <span className={["flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-label text-[9px] tracking-[0.1em] transition-all duration-300", active ? "border-gold bg-gold text-navy" : "border-navy/25 text-navy/45 group-hover:border-gold group-hover:text-gold-deep"].join(" ")}>
                        {active ? String(order + 1).padStart(2, "0") : "＋"}
                      </span>
                      <span className="flex-1">
                        <span className={["block font-display text-[1.15rem] font-light leading-tight transition-colors duration-300", active ? "text-navy" : "text-navy/70 group-hover:text-navy"].join(" ")}>{destination.name}</span>
                        <span className="mt-0.5 block font-label text-[8.5px] uppercase tracking-[0.16em] text-navy/40">{stop?.days ?? destination.region}</span>
                      </span>
                      <span className={["font-label text-[8.5px] uppercase tracking-[0.14em] transition-colors duration-300", active ? "text-gold-deep" : "text-navy/25"].join(" ")}>{active ? "On route" : "Add"}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-5 text-[10.5px] leading-relaxed text-navy/40">
              Map data © OpenStreetMap contributors. Satellite imagery by Esri, Maxar and Earthstar Geographics. Terrain by OpenTopoMap (CC-BY-SA).
            </p>
          </div>

          <div className="order-2 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
            <div className="h-[420px] sm:h-[520px] lg:h-full lg:min-h-[640px]">
              <MapView destinationsData={destinationsData} stops={stops} selected={selected} onToggle={toggle} focusToken={focusToken} fitToken={fitToken} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
