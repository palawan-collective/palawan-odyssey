import { EnquiryForm } from "@/components/enquiry-form";
import type { SiteContent } from "@/lib/site-content";

type EnquiryConfig = SiteContent["enquiry"];

export function EnquirySection({ config }: { config: EnquiryConfig }) {
  return (
    <section id="enquire" className="scroll-mt-20 bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-navy/50">
              <span className="h-px w-8 bg-gold" aria-hidden />{config.eyebrow}
            </p>
            <h2 className="display mt-6 text-[clamp(2.25rem,4.4vw,3.75rem)] text-navy">
              {config.titleLines[0]}<br /><em className="italic">{config.titleLines[1]}</em>
            </h2>
            <p className="mt-6 max-w-md text-[14px] leading-relaxed text-navy/70">{config.introduction}</p>

            <ol className="mt-8 border-t border-navy/15">
              {config.steps.map((step, index) => (
                <li key={`${index}-${step.title}`} className="flex gap-4 border-b border-navy/10 py-3.5">
                  <span className="w-6 shrink-0 font-label text-[10px] tracking-[0.14em] text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-label text-[10px] uppercase tracking-[0.16em] text-navy">{step.title}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-navy/55">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 space-y-1.5">
              <p className="font-label text-[9px] uppercase tracking-[0.2em] text-navy/40">{config.contactLabel}</p>
              <a href={`mailto:${config.contactEmail}`} className="block text-[14px] text-navy transition-colors duration-300 hover:text-gold-deep">{config.contactEmail}</a>
              <p className="text-[12px] text-navy/50">{config.responseNote}</p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-xl border border-navy/10 bg-ivory p-6 sm:p-8 lg:p-10"><EnquiryForm /></div>
            <p className="mt-4 font-label text-[9px] uppercase tracking-[0.18em] text-navy/35">This form is not a booking. No payment is taken.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
