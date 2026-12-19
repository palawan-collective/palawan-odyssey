"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo, BrandMark, BrandWordmark } from "@/components/logo";
import type { BrandingRecord } from "@/lib/branding";
import type { SiteContent } from "@/lib/site-content";

type HeaderConfig = SiteContent["header"];

export function SiteHeader({ config, branding }: { config: HeaderConfig; branding: BrandingRecord }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const anchor = (hash: string) => (pathname === "/" ? `#${hash}` : `/#${hash}`);
  const light = !scrolled && !open;

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          light
            ? "border-b border-transparent bg-transparent text-ivory"
            : "border-b border-navy/10 bg-ivory/95 text-navy backdrop-blur-md",
        ].join(" ")}
      >
        <div className={["mx-auto flex items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-8 lg:px-12", light ? "h-[76px] lg:h-[92px]" : "h-[64px] lg:h-[74px]"].join(" ")}>
          <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-2.5" aria-label={`${config.brand} — home`}>
            {branding.logoDataUrl ? (
              <BrandLogo
                src={branding.logoDataUrl}
                alt={config.brand}
                size={branding.headerSize}
                variant="wordmark"
              />
            ) : (
              <>
                <BrandMark tone={light ? "light" : "dark"} className="h-9 w-auto shrink-0" />
                <BrandWordmark tone={light ? "light" : "dark"} className="hidden h-3 w-auto sm:block" />
              </>
            )}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
            {config.navigation.map((item) => (
              <Link
                key={`${item.hash}-${item.label}`}
                href={anchor(item.hash)}
                className={[
                  "relative font-label text-[10px] uppercase transition-colors duration-300",
                  light ? "text-ivory/80 tracking-[0.22em] hover:text-gold" : "text-navy/70 tracking-[0.2em] hover:text-navy",
                ].join(" ")}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={anchor(config.ctaHash)}
              className={["btn hidden lg:inline-flex", light ? "bg-gold text-navy hover:bg-[#d8bd85]" : "bg-navy text-ivory hover:bg-navy-soft"].join(" ")}
              style={{ padding: "0.8rem 1.35rem" }}
            >
              {config.ctaLabel}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-10 w-10 flex-col items-end justify-center gap-[5px] xl:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden className={["block h-px transition-all duration-300", open ? "w-6 translate-y-[3px] rotate-45" : "w-6", light ? "bg-ivory" : "bg-navy"].join(" ")} />
              <span aria-hidden className={["block h-px transition-all duration-300", open ? "w-6 -translate-y-[3px] -rotate-45" : "w-4", light ? "bg-ivory" : "bg-navy"].join(" ")} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={["fixed inset-0 z-40 flex flex-col bg-navy text-ivory transition-all duration-500 xl:hidden", open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"].join(" ")}
        aria-hidden={!open}
      >
        <div className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-8 pb-10 pt-24">
          <p className="eyebrow mb-6 text-gold">{config.brand}</p>
          {config.navigation.map((item, index) => (
            <Link
              key={`${item.hash}-${item.label}`}
              href={anchor(item.hash)}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="group flex items-baseline justify-between border-b border-ivory/10 py-4"
            >
              <span className="font-display text-[2rem] font-light leading-none sm:text-[2.5rem]">{item.label}</span>
              <span className="font-label text-[10px] uppercase tracking-[0.2em] text-ivory/35">{String(index + 1).padStart(2, "0")}</span>
            </Link>
          ))}
          <Link href={anchor(config.ctaHash)} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="btn btn-gold mt-8 self-start">
            {config.ctaLabel}
          </Link>
          <p className="mt-10 font-sans text-sm leading-relaxed text-ivory/50">
            {config.mobileDescriptor}<br />{config.mobileRoute}
          </p>
        </div>
      </div>
    </>
  );
}
