import Link from "next/link";

type NavItem = { href: string; eyebrow: string; title: string };

type PageFooterNavProps = {
  prev?: NavItem;
  next?: NavItem;
  related?: { href: string; label: string }[];
  backHref: string;
  backLabel: string;
};

/**
 * End-of-page wayfinding: previous / next destination, related links, and a way
 * back to the map or collection so a visitor is never stranded at the bottom.
 */
export function PageFooterNav({
  prev,
  next,
  related = [],
  backHref,
  backLabel,
}: PageFooterNavProps) {
  return (
    <section className="bg-navy text-ivory" aria-label="Continue exploring">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <p className="eyebrow mb-6 text-[9px] text-ivory/40">Continue exploring</p>

        <div className="grid gap-px overflow-hidden rounded-[3px] bg-ivory/10 sm:grid-cols-2">
          {prev ? (
            <Link
              href={prev.href}
              className="group bg-navy p-7 transition-colors duration-500 hover:bg-navy-soft lg:p-10"
            >
              <p className="eyebrow text-[9px] text-ivory/45">← {prev.eyebrow}</p>
              <p className="mt-3 font-display text-[1.7rem] font-light leading-tight transition-colors duration-300 group-hover:text-gold">
                {prev.title}
              </p>
            </Link>
          ) : (
            <div className="bg-navy" />
          )}

          {next ? (
            <Link
              href={next.href}
              className="group bg-navy p-7 text-left transition-colors duration-500 hover:bg-navy-soft sm:text-right lg:p-10"
            >
              <p className="eyebrow text-[9px] text-ivory/45">{next.eyebrow} →</p>
              <p className="mt-3 font-display text-[1.7rem] font-light leading-tight transition-colors duration-300 group-hover:text-gold">
                {next.title}
              </p>
            </Link>
          ) : (
            <div className="bg-navy" />
          )}
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-ivory/12 pt-8 lg:flex-row lg:items-center lg:justify-between">
          {related.length > 0 ? (
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {related.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-label text-[10px] uppercase tracking-[0.18em] text-ivory/65 transition-colors duration-300 hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <span />
          )}

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href={backHref}
              className="font-label text-[10px] uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:text-gold"
            >
              ← {backLabel}
            </Link>
            <a
              href="#"
              className="font-label text-[10px] uppercase tracking-[0.2em] text-ivory/50 transition-colors duration-300 hover:text-gold"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
