"use client";

import { Check, Layers, Package, Radar } from "lucide-react";

const PLANS = [
  {
    id: "starter",
    price: "$0",
    period: "/Month",
    cta: "Start Free",
    href: "#track",
    Icon: Package,
    features: [
      "Up to 25 active shipments & courier auto-match",
      "Manual tracking number lookup",
      "Public status links for buyers",
      "Basic delivery notifications",
    ],
  },
  {
    id: "pro",
    price: "$9",
    period: "/Month",
    cta: "Upgrade to Pro",
    href: "#track",
    Icon: Radar,
    features: [
      "Unlimited live shipment timelines & courier auto-match",
      "Batch paste from spreadsheets or order emails",
      "Clean, read-only status links for buyers & teammates",
      "Customs hold & hub delay alerts in one view",
    ],
  },
  {
    id: "pro-plus",
    price: "$89",
    period: "/Year",
    cta: "Upgrade to Pro+",
    href: "#track",
    Icon: Layers,
    features: [
      "Everything in Pro, billed annually (save $19)",
      "Priority webhook & CSV export pipelines",
      "Team workspaces with shared carrier rules",
      "Dedicated SLA support & custom branding",
    ],
  },
];

function PricingCard({ plan }) {
  const { Icon } = plan;

  return (
    <article className="w-full max-w-[320px] shrink-0 rounded-[2.25rem] bg-[#24B6FC] px-6 py-8 text-white sm:max-w-87.5 sm:rounded-[2.75rem] sm:px-8 sm:py-10">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#24B6FC] sm:h-12 sm:w-12">
        <Icon
          className="h-5.5 w-5.5 sm:h-6 sm:w-6"
          strokeWidth={2.2}
          aria-hidden="true"
        />
      </div>

      <div className="mt-5 flex items-baseline gap-1.5 leading-none sm:mt-6">
        <span className="font-[anton] text-[2.7rem] tracking-tight sm:text-[3.35rem]">
          {plan.price}
        </span>

        <span className="font-[anton] text-lg tracking-wide sm:text-2xl">
          {plan.period}
        </span>
      </div>

      <div
        aria-hidden="true"
        className="mt-4 mb-6 border-t border-dashed border-white/75"
      />

      <ul className="space-y-3 text-[13px] font-medium leading-snug text-white/95 sm:space-y-3.5 sm:text-[13.5px]">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[#24B6FC]"
            >
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>

            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 sm:mt-9">
        <a
          href={plan.href}
          className="flex w-full items-center justify-center rounded-[1.25rem] bg-white px-6 py-3 font-[anton] text-xl tracking-wide text-[#24B6FC] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 sm:py-3.5 sm:text-2xl"
        >
          {plan.cta}
        </a>
      </div>
    </article>
  );
}

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="flex w-full items-center justify-center bg-white px-4 py-16 sm:px-6 sm:py-20 md:py-28"
    >
      <div className="flex w-full max-w-6xl flex-col items-center justify-center gap-5 md:flex-row md:gap-6">
        {PLANS.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  );
}