import { BrandLogo } from "@/components/logo";
import { Photo } from "@/components/photo";
import type { BrandingRecord } from "@/lib/branding";
import type { SiteContent } from "@/lib/site-content";

type HeroConfig = SiteContent["hero"];

export function Hero({
  config,
  branding,
}: {
  config: HeroConfig;
  branding: BrandingRecord;
}) {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <Photo
          id={config.image.id}
          alt={config.image.alt}
          eager
          sizes="100vw"
          className="hero-drift h-full w-full object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-navy/40" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-navy via-navy/45 to-transparent" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pb-10">
        {branding.showInHero && branding.logoDataUrl ? (
          <div className="rise mb-8">
            <BrandLogo
              src={branding.logoDataUrl}
              alt="Palawan Collective"
              size={branding.heroSize}
              variant="lockup"
            />
          </div>
        ) : null}

        <p className="eyebrow rise flex items-center gap-3 text-ivory/70">
          <span className="h-px w-8 bg-gold" aria-hidden />
          {config.eyebrow}
        </p>

        <h1 className="display rise-late mt-6 max-w-[16ch] text-[clamp(2.6rem,6.2vw,5.75rem)] text-ivory">
          {config.titleLines.map((line, index) => (
            <span key={`${index}-${line}`} className={[
              "block",
              index === config.titleLines.length - 1 ? "italic" : "",
            ].join(" ")}>
              {line}
            </span>
          ))}
        </h1>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-[15px] leading-relaxed text-ivory/75 lg:col-span-6 lg:text-base">
            {config.body}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <a href={`#${config.primaryCta.hash}`} className="btn btn-gold">
              {config.primaryCta.label}
            </a>
            <a href={`#${config.secondaryCta.hash}`} className="btn btn-outline-light">
              {config.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-ivory/25 pt-5 sm:flex-row sm:items-center sm:justify-between lg:mt-12">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {config.indicators.map((indicator, index) => (
              <li key={`${index}-${indicator.label}`} className="flex items-center gap-6">
                {index > 0 ? <span className="hidden h-6 w-px bg-gold/40 sm:block" aria-hidden /> : null}
                <span className="flex items-baseline gap-2">
                  <span className="font-display text-[1.6rem] font-light leading-none text-ivory">{indicator.value}</span>
                  <span className="eyebrow text-[10px] text-ivory/55">{indicator.label}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="font-label text-[10px] uppercase tracking-[0.22em] text-ivory/45">
            {config.locationCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
