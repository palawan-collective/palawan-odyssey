"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Car,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Luggage,
  Plane,
} from "lucide-react";
import {
  flightWindows,
  legShortName,
  modeLabel,
  passengerOptions,
  seaplanePartner,
  transferLegs,
} from "@/lib/transfers";
import { useTransferSelections } from "@/lib/use-transfer-selections";
import type { SiteContent } from "@/lib/site-content";

type TransfersConfig = SiteContent["transfers"];

function ModeToggle({
  value,
  eligible,
  onChange,
}: {
  value: "private_van" | "seaplane_charter";
  eligible: boolean;
  onChange: (next: "private_van" | "seaplane_charter") => void;
}) {
  return (
    <div
      role="group"
      aria-label="Transfer mode"
      className="grid grid-cols-2 overflow-hidden rounded-[3px] border border-navy/15"
    >
      <button
        type="button"
        onClick={() => onChange("private_van")}
        aria-pressed={value === "private_van"}
        className={[
          "flex items-center justify-center gap-2 px-3 py-2.5 font-label text-[9px] uppercase tracking-[0.15em] transition-colors duration-300",
          value === "private_van"
            ? "bg-navy text-ivory"
            : "bg-white text-navy/55 hover:bg-sand/50 hover:text-navy",
        ].join(" ")}
      >
        <Car size={13} strokeWidth={1.6} aria-hidden />
        Private Van
      </button>
      <button
        type="button"
        disabled={!eligible}
        onClick={() => onChange("seaplane_charter")}
        aria-pressed={value === "seaplane_charter"}
        className={[
          "flex items-center justify-center gap-2 px-3 py-2.5 font-label text-[9px] uppercase tracking-[0.15em] transition-colors duration-300",
          !eligible
            ? "cursor-not-allowed bg-white text-navy/25"
            : value === "seaplane_charter"
              ? "bg-crimson text-ivory"
              : "bg-white text-navy/55 hover:bg-crimson/10 hover:text-crimson",
        ].join(" ")}
      >
        <Plane size={13} strokeWidth={1.6} aria-hidden />
        Seaplane
        {eligible ? (
          <span className="border border-current px-1 py-px text-[7px] tracking-[0.12em] opacity-80">
            Upgrade
          </span>
        ) : null}
      </button>
    </div>
  );
}

function ComparisonCard({ config }: { config: TransfersConfig }) {
  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-navy/12 bg-white">
      <div className="grid gap-px bg-navy/10 sm:grid-cols-2">
        <div className="bg-white p-6 lg:p-8">
          <div className="flex items-center gap-3">
            <Car size={18} strokeWidth={1.5} className="text-navy/70" aria-hidden />
            <div>
              <p className="font-display text-[1.35rem] font-light leading-tight text-navy">
                {config.comparison.vanTitle}
              </p>
              <p className="mt-0.5 font-label text-[8px] uppercase tracking-[0.16em] text-navy/45">
                {config.comparison.vanSubtitle}
              </p>
            </div>
          </div>
          <ul className="mt-5 space-y-3">
            {config.comparison.vanPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 border-t border-navy/10 pt-3 text-[12.5px] leading-relaxed text-navy/65"
              >
                <span className="mt-[7px] h-px w-3 shrink-0 bg-gold" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 lg:p-8">
          <div className="flex items-center gap-3">
            <Plane size={18} strokeWidth={1.5} className="text-crimson" aria-hidden />
            <div>
              <p className="font-display text-[1.35rem] font-light leading-tight text-navy">
                {config.comparison.seaplaneTitle}
              </p>
              <p className="mt-0.5 font-label text-[8px] uppercase tracking-[0.16em] text-crimson">
                {config.comparison.seaplaneSubtitle}
              </p>
            </div>
          </div>
          <ul className="mt-5 space-y-3">
            {config.comparison.seaplanePoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 border-t border-crimson/20 pt-3 text-[12.5px] leading-relaxed text-navy/65"
              >
                <span className="mt-[7px] h-px w-3 shrink-0 bg-crimson" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-start gap-2 border-t border-navy/10 pt-3 text-[11px] leading-relaxed text-navy/50">
            <Luggage size={14} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden />
            {config.comparison.baggageNote}
          </p>
        </div>
      </div>
    </div>
  );
}

function BookingSummary({
  config,
  onSend,
}: {
  config: TransfersConfig;
  onSend?: () => void;
}) {
  const { selections, seaplaneLegs } = useTransferSelections();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="eyebrow text-[9px] text-navy/45">{config.summaryTitle}</p>
        <p className="font-label text-[8px] uppercase tracking-[0.14em] text-navy/35">
          {seaplaneLegs.length > 0
            ? `${seaplaneLegs.length} seaplane upgrade${seaplaneLegs.length === 1 ? "" : "s"}`
            : "All van"}
        </p>
      </div>

      <ol className="mt-4">
        {selections.map((selection) => {
          const seaplane = selection.mode === "seaplane_charter";
          return (
            <li key={selection.legId} className="border-t border-navy/12 py-3">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[12px] leading-relaxed text-navy/80">
                  Leg {transferLegs.find((leg) => leg.id === selection.legId)?.legNumber}:{" "}
                  {selection.legName}
                </p>
                <span
                  className={[
                    "mt-0.5 shrink-0 font-label text-[8px] uppercase tracking-[0.13em]",
                    seaplane ? "text-crimson" : "text-navy/45",
                  ].join(" ")}
                >
                  {modeLabel(selection.mode)}
                </span>
              </div>
              {seaplane ? (
                <p className="mt-1.5 text-[10.5px] leading-relaxed text-navy/50">
                  {selection.passengerCount} guests · {selection.preferredFlightWindow} preferred
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

      {seaplaneLegs.length > 0 ? (
        <p className="mt-4 border-l border-crimson pl-3 text-[10.5px] leading-relaxed text-navy/55">
          {config.summaryNote}
        </p>
      ) : (
        <p className="mt-4 text-[10.5px] leading-relaxed text-navy/45">{config.summaryEmpty}</p>
      )}

      {onSend ? (
        <a href="#enquire" onClick={onSend} className="btn btn-navy mt-5 w-full">
          {config.summaryCta}
        </a>
      ) : null}

      <a
        href={seaplanePartner.url}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 font-label text-[8.5px] uppercase tracking-[0.15em] text-navy/50 transition-colors hover:text-crimson"
      >
        {config.partnerLabel}
        <ExternalLink size={11} strokeWidth={1.8} aria-hidden />
      </a>
    </div>
  );
}

export function TransferPlanner({ config }: { config: TransfersConfig }) {
  const {
    selections,
    seaplaneLegs,
    setMode,
    setPassengerCount,
    setPreferredWindow,
    applyFullAerial,
    resetToVan,
  } = useTransferSelections();
  const [compareOpen, setCompareOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.04 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const eligibleCount = transferLegs.filter((leg) => leg.seaplaneEligible).length;
  const fullAerial = seaplaneLegs.length === eligibleCount;

  return (
    <section
      ref={sectionRef}
      id="transfers"
      className="scroll-mt-20 bg-sand/45 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-navy/50">
              <span className="h-px w-8 bg-crimson" aria-hidden />
              {config.eyebrow}
            </p>
            <h2 className="display mt-6 text-[clamp(2.15rem,4.2vw,3.75rem)] text-navy">
              {config.titleLines[0]}
              <br />
              <em className="italic">{config.titleLines[1]}</em>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[14px] leading-relaxed text-navy/65">{config.introduction}</p>
            <button
              type="button"
              onClick={() => setCompareOpen((open) => !open)}
              aria-expanded={compareOpen}
              className="link-gold mt-4 inline-flex items-center gap-2"
            >
              {compareOpen ? config.compareOpenLabel : config.compareLabel}
              <ArrowRight size={12} strokeWidth={1.8} aria-hidden />
            </button>
          </div>
        </div>

        {compareOpen ? <ComparisonCard config={config} /> : null}

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-crimson/25 bg-white/70 px-5 py-4">
          <div>
            <p className="font-label text-[9px] uppercase tracking-[0.16em] text-navy/50">
              {config.fullAerialLabel}
            </p>
            <p className="mt-1.5 max-w-xl text-[11px] leading-relaxed text-navy/50">
              {config.fullAerialNote}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {seaplaneLegs.length > 0 ? (
              <button
                type="button"
                onClick={resetToVan}
                className="btn btn-outline-navy"
              >
                {config.resetLabel}
              </button>
            ) : null}
            <button
              type="button"
              onClick={applyFullAerial}
              disabled={fullAerial}
              className="btn bg-crimson text-ivory hover:bg-crimson-deep disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plane size={13} strokeWidth={1.8} aria-hidden />
              {fullAerial ? "All eligible legs upgraded" : "Upgrade all eligible legs"}
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {transferLegs.map((leg) => {
              const selection = selections.find((item) => item.legId === leg.id);
              const seaplane = selection?.mode === "seaplane_charter";
              return (
                <article
                  key={leg.id}
                  className={[
                    "rounded-xl border bg-white p-5 transition-colors duration-300 sm:p-6",
                    seaplane ? "border-crimson/40" : "border-navy/12",
                  ].join(" ")}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow text-[9px] text-navy/40">
                        Leg {leg.legNumber}
                      </p>
                      <h3 className="mt-2 font-display text-[1.5rem] font-light leading-tight text-navy">
                        {leg.from} <span className="text-gold-deep">→</span> {leg.to}
                      </h3>
                      {!leg.seaplaneEligible ? (
                        <p className="mt-2 max-w-md text-[11px] leading-relaxed text-navy/45">
                          {leg.seaplaneDetail}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex gap-6">
                      <div>
                        <p className="font-label text-[8px] uppercase tracking-[0.15em] text-navy/40">
                          <Clock size={11} strokeWidth={1.6} className="mr-1 inline align-[-1px]" aria-hidden />
                          Private van
                        </p>
                        <p
                          className={[
                            "mt-1 font-display text-[1.15rem] leading-none",
                            seaplane ? "text-navy/35" : "text-navy",
                          ].join(" ")}
                        >
                          {leg.groundTime}
                        </p>
                      </div>
                      {leg.seaplaneEligible ? (
                        <div>
                          <p className="font-label text-[8px] uppercase tracking-[0.15em] text-crimson/70">
                            <Plane size={11} strokeWidth={1.6} className="mr-1 inline align-[-1px]" aria-hidden />
                            Seaplane
                          </p>
                          <p
                            className={[
                              "mt-1 font-display text-[1.15rem] leading-none",
                              seaplane ? "text-crimson" : "text-navy/35",
                            ].join(" ")}
                          >
                            {leg.seaplaneTime}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:items-start">
                    <ModeToggle
                      value={selection?.mode ?? "private_van"}
                      eligible={leg.seaplaneEligible}
                      onChange={(next) => setMode(leg.id, next)}
                    />

                    <div>
                      {seaplane ? (
                        <>
                          <div className="flex flex-wrap gap-3">
                            <label className="min-w-[120px] flex-1">
                              <span className="field-label">Guests</span>
                              <select
                                value={selection?.passengerCount ?? "3–4"}
                                onChange={(event) => setPassengerCount(leg.id, event.target.value)}
                                className="field"
                              >
                                {passengerOptions.map((option) => (
                                  <option key={option} value={option}>
                                    {option}
                                  </option>
                                ))}
                              </select>
                            </label>
                            <label className="min-w-[130px] flex-1">
                              <span className="field-label">Preferred window</span>
                              <select
                                value={selection?.preferredFlightWindow ?? "Morning"}
                                onChange={(event) =>
                                  setPreferredWindow(
                                    leg.id,
                                    event.target.value as "Morning" | "Afternoon",
                                  )
                                }
                                className="field"
                              >
                                {flightWindows.map((option) => (
                                  <option key={option} value={option}>
                                    {option}
                                  </option>
                                ))}
                              </select>
                            </label>
                          </div>
                          <p className="mt-3 font-label text-[8px] uppercase tracking-[0.16em] text-crimson">
                            + Estimated upgrade (pending confirmation)
                          </p>
                          <p className="mt-2 text-[10.5px] leading-relaxed text-navy/50">
                            {seaplanePartner.disclaimer}
                          </p>
                        </>
                      ) : (
                        <p className="text-[11.5px] leading-relaxed text-navy/50">
                          {leg.groundDetail}
                          {leg.seaplaneEligible ? (
                            <>
                              {" "}
                              <button
                                type="button"
                                onClick={() => setMode(leg.id, "seaplane_charter")}
                                className="font-label text-[8.5px] uppercase tracking-[0.15em] text-crimson underline decoration-crimson/40 underline-offset-4 hover:decoration-crimson"
                              >
                                Save {leg.timeSaved} by air
                              </button>
                            </>
                          ) : null}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Booking summary — sticky on large screens */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 rounded-xl border border-navy/12 bg-white p-6">
              <BookingSummary config={config} />
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile booking summary drawer */}
      <div
        className={inView ? "fixed inset-x-0 bottom-0 z-[65] lg:hidden" : "hidden"}
      >
        <div
          className={[
            "border-t border-navy/10 bg-white transition-all duration-500",
            drawerOpen ? "max-h-[70vh] overflow-y-auto" : "max-h-0 overflow-hidden",
          ].join(" ")}
        >
          <div className="p-5">
            <BookingSummary config={config} onSend={() => setDrawerOpen(false)} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen((open) => !open)}
          aria-expanded={drawerOpen}
          className="flex w-full items-center justify-between gap-4 border-t border-navy/10 bg-crimson px-5 py-4 text-ivory"
        >
          <span className="flex items-center gap-3">
            <Plane size={15} strokeWidth={1.8} aria-hidden />
            <span className="font-label text-[9px] uppercase tracking-[0.18em]">
              {seaplaneLegs.length > 0
                ? `${seaplaneLegs.length} seaplane upgrade${seaplaneLegs.length === 1 ? "" : "s"} requested`
                : "Booking summary"}
            </span>
          </span>
          {drawerOpen ? (
            <ChevronDown size={16} strokeWidth={1.8} aria-hidden />
          ) : (
            <ChevronUp size={16} strokeWidth={1.8} aria-hidden />
          )}
        </button>
      </div>
    </section>
  );
}
