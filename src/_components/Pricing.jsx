"use client";

const FEATURES = [
  "Unlimited live shipment timelines & courier auto-match",
  "Batch paste from spreadsheets or order emails",
  "Clean, read-only status links for buyers & teammates",
  "Customs hold & hub delay alerts in one view",
  "Priority support within 24 hours",
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="flex w-full items-center justify-center  px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="relative w-full max-w-md">
        {/* Layered paper-cutout backing sheets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 -translate-x-2.5 translate-y-4 -rotate-2 rounded-[2.25rem] border border-[#37C1FD]/25 bg-[#EBF4FF]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 translate-x-2 translate-y-2.5 rotate-1 rounded-[2.25rem] border border-[#37C1FD]/35 bg-[#B7E8FF]"
        />

        {/* Peeking Trace mascot sticker on bottom-right edge */}
        <img
          src="/logo.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-5 z-20 h-16 w-16 rotate-12 drop-shadow-[0_6px_12px_rgba(15,41,66,0.18)] sm:-right-6 sm:-bottom-6 sm:h-20 sm:w-20"
        />

        <article className="relative overflow-hidden rounded-[2.25rem] border-2 border-[#1FB0F0] bg-[#37C1FD] px-6 py-9 text-white shadow-[0_14px_0_#0F2942]/15 sm:px-9 sm:py-11">
          {/* Top sticker badge */}
          <div className="flex justify-center">
            <span className="inline-flex -rotate-1 items-center rounded-full border border-[#0F2942]/15 bg-white px-4 py-1 text-xs font-bold tracking-wide text-[#0F2942] shadow-sm">
              Early price · $149 after launch
            </span>
          </div>

          {/* Price lockup */}
          <div className="mt-6 text-center">
            <p className="text-xs font-extrabold tracking-[0.22em] text-white/90 uppercase sm:text-sm">
              Lifetime
            </p>

            <div className="mt-3 flex items-start justify-center gap-1 leading-none">
              <span className="mt-2 text-2xl font-extrabold text-white/90 sm:text-3xl">
                $
              </span>
              <span className="text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
                99
              </span>
            </div>

            <p className="mt-2 text-sm font-semibold text-white/90">One time</p>
          </div>

          {/* Perforated divider */}
          <div
            aria-hidden="true"
            className="my-7 border-t-2 border-dashed border-white/40"
          />

          {/* Checklist */}
          <ul className="space-y-3.5 text-sm font-medium text-white sm:text-[15px]">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#37C1FD] shadow-xs">
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 4.5"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="leading-snug">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Tactile pill CTA */}
          <div className="mt-8">
            <a
              href="#track"
              className="group flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0F2942]/15 bg-white px-6 py-3.5 text-sm font-extrabold tracking-tight text-[#0F2942] shadow-[0_5px_0_#0F2942]/25 transition-all duration-150 hover:bg-[#F0F9FF] active:translate-y-1 active:shadow-[0_1px_0_#0F2942]/25 sm:text-base"
            >
              <span>Get lifetime access</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          </div>

          {/* Footnotes */}
          <p className="mt-5 text-center text-xs leading-relaxed text-white/90">
            Less than a month of most subscriptions, and it never renews.
          </p>
          <div className="mt-2 text-center">
            <a
              href="#redeem"
              className="text-xs font-semibold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white"
            >
              Already have a license?
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
