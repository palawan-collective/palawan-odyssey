import type { SiteContent } from "@/lib/site-content";

type FaqContent = SiteContent["faq"];

export function FaqSection({ config }: { config: FaqContent }) {
  return (
    <section id="faq" className="scroll-mt-20 bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3 text-navy/50">
              <span className="h-px w-8 bg-gold" aria-hidden />
              {config.eyebrow}
            </p>
            <h2 className="display mt-6 text-[clamp(2rem,4vw,3.25rem)] text-navy">
              {config.titleLines[0]}
              <br />
              <em className="italic">{config.titleLines[1]}</em>
            </h2>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-navy/60">
              {config.introduction}
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-navy/15">
              {config.items.map((item, index) => (
                <details key={`${item.question}-${index}`} className="group border-b border-navy/15">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5">
                    <span className="flex gap-4">
                      <span className="pt-1 font-label text-[9px] tracking-[0.12em] text-gold-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[1.25rem] font-light leading-snug text-navy sm:text-[1.45rem]">
                        {item.question}
                      </span>
                    </span>
                    <span className="mt-1 font-display text-xl leading-none text-gold-deep transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-5 pl-9 text-[13px] leading-relaxed text-navy/65 sm:pl-[3.25rem]">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-[10.5px] leading-relaxed text-navy/40">
              Need something more specific? <a href="#enquire" className="underline decoration-gold/60 underline-offset-4 hover:text-gold-deep">Ask the concierge</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
