import Link from "next/link";
import { BrandLogo, Logo } from "@/components/logo";
import type { BrandingRecord } from "@/lib/branding";
import type { SiteContent } from "@/lib/site-content";

type FooterConfig = SiteContent["footer"];

export function SiteFooter({
  config,
  branding,
}: {
  config: FooterConfig;
  branding: BrandingRecord;
}) {
  return (
    <footer id="footer" className="bg-navy text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-10 sm:px-8 sm:pt-12 md:pb-12 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 border-b border-ivory/10 pb-8 sm:gap-x-8 md:grid-cols-[1.4fr_1fr_1fr] md:gap-x-10 md:gap-y-0 md:pb-12 lg:gap-x-16">
          <div className="col-span-2 md:col-span-1">
            {branding.logoDataUrl ? (
              <BrandLogo
                src={branding.logoDataUrl}
                alt={config.brand}
                size={branding.footerSize}
                variant="lockup"
              />
            ) : (
              <Logo className="w-[168px] sm:w-[188px]" title={config.brand} />
            )}
            <p className="mt-5 max-w-sm font-display text-[1.5rem] font-light leading-[1.12] text-ivory/90 sm:text-[1.9rem]">
              {config.tagline[0]}<br />{config.tagline[1]}
            </p>
            <p className="mt-4 hidden max-w-sm text-[13px] leading-relaxed text-ivory/50 sm:block">
              {config.description}
            </p>
            <p className="mt-4 max-w-xs text-[12.5px] italic leading-relaxed text-ivory/45">
              <span className="font-label text-[9px] not-italic uppercase tracking-[0.22em] text-gold/80">
                Amuma —{" "}
              </span>
              {config.philosophy}
            </p>
          </div>

          <div>
            <p className="eyebrow text-ivory/40">{config.navigationHeading}</p>
            <ul className="mt-4 space-y-2">
              {config.links.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <Link href={link.href} className="text-[13px] text-ivory/70 transition-colors duration-300 hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-ivory/40">{config.contactHeading}</p>
            <ul className="mt-4 space-y-2 text-[13px] leading-relaxed text-ivory/70">
              <li>
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="break-words transition-colors duration-300 hover:text-gold"
                >
                  {config.contactEmail.replace("@", "@\u200B")}
                </a>
              </li>
              <li className="text-ivory/45">{config.location}</li>
              <li className="text-ivory/45">{config.response}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between lg:py-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="text-[10px] uppercase tracking-[0.16em] text-ivory/35">
              © {new Date().getFullYear()} {config.brand}. All rights reserved.
            </p>
            <Link href="/admin" className="font-label text-[8px] uppercase tracking-[0.16em] text-ivory/30 transition-colors hover:text-gold">
              {config.adminLinkLabel}
            </Link>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {config.socials.map((social) => (
                <li key={`${social.label}-${social.href}`}>
                  <a href={social.href} className="text-[9px] uppercase tracking-[0.18em] text-ivory/50 transition-colors duration-300 hover:text-gold" rel="noreferrer" target="_blank">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="max-w-xl text-[10.5px] leading-relaxed text-ivory/30 sm:text-right">
            {config.disclosure}
          </p>
        </div>
      </div>
    </footer>
  );
}
