"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "retreats", label: "The Collection", dark: false },
  { id: "journey", label: "The Journey", dark: true },
  { id: "experiences", label: "Experiences", dark: false },
  { id: "route-map", label: "Route Map", dark: false },
  { id: "destinations", label: "Destinations", dark: false },
  { id: "amuma", label: "Amuma", dark: true },
  { id: "journal", label: "Journal", dark: false },
  { id: "faq", label: "FAQ", dark: false },
  { id: "transfers", label: "Transfers", dark: false },
  { id: "enquire", label: "Enquire", dark: false },
];

/**
 * Homepage wayfinding: a scroll-progress hairline, a section index that tracks
 * the reader's position on wide screens, and a back-to-top control.
 */
export function SectionNav() {
  const [active, setActive] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    elements.forEach((element) => observer.observe(element));

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
      setShowTop(window.scrollY > 900);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const current = sections.find((section) => section.id === active);
  const onDark = Boolean(current?.dark);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
        <div
          className="h-full origin-left bg-gold transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <nav
        aria-label="Page sections"
        className={[
          "fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 xl:block",
          active ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        <ul className="flex flex-col items-end gap-2.5">
          {sections.map((section) => {
            const on = active === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={on ? "true" : undefined}
                  className="group flex items-center gap-3"
                >
                  <span
                    className={[
                      "font-label text-[9px] uppercase tracking-[0.18em] transition-all duration-300 opacity-0 group-hover:opacity-100",
                      onDark ? "text-ivory/80" : "text-navy/70",
                      on ? "!opacity-100 " + (onDark ? "text-gold" : "text-gold-deep") : "",
                    ].join(" ")}
                  >
                    {section.label}
                  </span>
                  <span
                    className={[
                      "h-px transition-all duration-500",
                      on
                        ? "w-9 bg-gold"
                        : onDark
                          ? "w-4 bg-ivory/35 group-hover:w-7 group-hover:bg-ivory/70"
                          : "w-4 bg-navy/30 group-hover:w-7 group-hover:bg-navy/60",
                    ].join(" ")}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={[
          "fixed bottom-4 left-4 z-[60] rounded-[3px] border border-navy/15 bg-ivory/95 px-3.5 py-2.5 font-label text-[9px] uppercase tracking-[0.2em] text-navy shadow-[0_10px_28px_rgba(11,31,42,0.14)] backdrop-blur transition-all duration-500 hover:border-gold",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        ].join(" ")}
      >
        Back to top ↑
      </button>
    </>
  );
}
