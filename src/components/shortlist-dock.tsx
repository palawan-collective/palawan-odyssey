"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { destinations } from "@/lib/destinations";
import { retreats } from "@/lib/retreats";
import { useShortlist } from "@/lib/use-shortlist";

export function ShortlistDock() {
  const { items, remove, clear } = useShortlist();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (items.length === 0) setOpen(false);
  }, [items.length]);

  if (items.length === 0) return null;

  const rows = items.map((item) => {
    if (item.kind === "destination") {
      const destination = destinations.find((entry) => entry.slug === item.slug);
      return {
        ...item,
        name: destination?.name ?? item.slug,
        meta: destination?.region ?? "Destination",
        href: `/destinations/${item.slug}`,
      };
    }
    const retreat = retreats.find((entry) => entry.slug === item.slug);
    return {
      ...item,
      name: retreat?.name ?? item.slug,
      meta: retreat?.location ?? "Retreat",
      href: `/retreats/${item.slug}`,
    };
  });

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="shortlist-panel"
        className="fixed bottom-4 right-4 z-[70] flex items-center gap-3 rounded-[3px] bg-navy px-4 py-3 font-label text-[10px] uppercase tracking-[0.2em] text-ivory shadow-[0_14px_36px_rgba(11,31,42,0.3)] transition-colors duration-300 hover:bg-navy-soft"
      >
        <span>Shortlist</span>
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.5 text-[10px] tracking-normal text-navy">
          {items.length}
        </span>
      </button>

      <div
        id="shortlist-panel"
        role="dialog"
        aria-label="Your shortlist"
        aria-hidden={!open}
        className={[
          "fixed bottom-20 right-4 z-[70] w-[min(360px,calc(100vw-2rem))] origin-bottom-right border border-navy/10 bg-ivory p-5 shadow-[0_24px_60px_rgba(11,31,42,0.25)] transition-all duration-500",
          open
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0",
        ].join(" ")}
      >
        <p className="eyebrow text-[9px] text-gold-deep">Your shortlist</p>
        <p className="mt-2 font-display text-[1.5rem] font-light leading-tight text-navy">
          Saved places
        </p>

        <ul className="mt-4 max-h-[46vh] overflow-y-auto">
          {rows.map((row) => (
            <li
              key={`${row.kind}-${row.slug}`}
              className="flex items-start justify-between gap-4 border-t border-navy/10 py-3"
            >
              <Link
                href={row.href}
                onClick={() => setOpen(false)}
                className="min-w-0 group"
              >
                <span className="eyebrow block text-[8.5px] text-navy/45">
                  {row.kind === "destination" ? "Destination" : "Retreat"} · {row.meta}
                </span>
                <span className="mt-1 block font-display text-[1.15rem] leading-tight text-navy transition-colors duration-300 group-hover:text-gold-deep">
                  {row.name}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => remove(row.kind, row.slug)}
                className="shrink-0 font-label text-[9px] uppercase tracking-[0.16em] text-navy/45 transition-colors duration-300 hover:text-navy"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-navy/10 pt-4">
          <button
            type="button"
            onClick={clear}
            className="font-label text-[9px] uppercase tracking-[0.16em] text-navy/45 transition-colors duration-300 hover:text-navy"
          >
            Clear all
          </button>
          <Link
            href="/#enquire"
            onClick={() => setOpen(false)}
            className="btn btn-navy"
          >
            Enquire
          </Link>
        </div>
        <p className="mt-4 text-[10.5px] leading-relaxed text-navy/45">
          Saved on this device only. Nothing is booked or confirmed until you
          send an enquiry.
        </p>
      </div>
    </>
  );
}
