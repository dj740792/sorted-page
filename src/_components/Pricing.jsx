"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Layers, Package, Radar } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

function PricingCard({ plan, cardRef, className = "" }) {
  const { Icon } = plan;

  return (
    <article
      ref={cardRef}
      className={`w-[280px] shrink-0 rounded-[2.25rem] bg-[#24B6FC] px-6 py-7 text-white shadow-none will-change-transform sm:w-[320px] sm:rounded-[2.5rem] sm:px-7 sm:py-9 lg:w-[350px] lg:rounded-[2.75rem] lg:px-8 lg:py-10 ${className}`}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#24B6FC] sm:h-12 sm:w-12 sm:rounded-2xl">
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} aria-hidden="true" />
      </div>

      <div className="mt-5 flex items-baseline gap-1.5 leading-none sm:mt-6">
        <span className="font-[anton] text-4xl tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
          {plan.price}
        </span>
        <span className="font-[anton] text-lg tracking-wide text-white/95 sm:text-xl lg:text-2xl">
          {plan.period}
        </span>
      </div>

      <div
        aria-hidden="true"
        className="mt-3.5 mb-5 border-t border-dashed border-white/75 sm:mt-4 sm:mb-6"
      />

      <ul className="space-y-2.5 text-[12.5px] font-medium leading-snug text-white/95 sm:space-y-3.5 sm:text-[13.5px]">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 sm:gap-3">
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

      <div className="mt-7 sm:mt-9">
        <a
          href={plan.href}
          className="flex w-full items-center justify-center rounded-[1.15rem] bg-white px-5 py-3 font-[anton] text-xl tracking-wide text-[#24B6FC] shadow-none transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 sm:rounded-[1.25rem] sm:px-6 sm:py-3.5 sm:text-2xl"
        >
          {plan.cta}
        </a>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const sectionRef = useRef(null);
  const leftCardRef = useRef(null);
  const centerCardRef = useRef(null);
  const rightCardRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const left = leftCardRef.current;
        const center = centerCardRef.current;
        const right = rightCardRef.current;
        if (!left || !center || !right) return;

        // Scrubbed timeline anchored to the centered stack:
        // Cards start stacked directly behind the center card and fan out symmetrically
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "center 50%",
            scrub: 0.6,
          },
        });

        tl.fromTo(
          center,
          { scale: 0.96, y: 18 },
          { scale: 1, y: 0, ease: "power2.out", duration: 1 },
          0,
        )
          .fromTo(
            left,
            { xPercent: 0, y: 18, rotate: 0, scale: 0.92, autoAlpha: 0 },
            {
              xPercent: -102,
              y: 16,
              rotate: -7,
              scale: 0.95,
              autoAlpha: 1,
              ease: "power2.out",
              duration: 1,
            },
            0,
          )
          .fromTo(
            right,
            { xPercent: 0, y: 18, rotate: 0, scale: 0.92, autoAlpha: 0 },
            {
              xPercent: 102,
              y: 16,
              rotate: 7,
              scale: 0.95,
              autoAlpha: 1,
              ease: "power2.out",
              duration: 1,
            },
            0,
          );
      });
    },
    { scope: sectionRef },
  );

  const [starter, pro, proPlus] = PLANS;

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="flex w-full items-center justify-center overflow-x-clip bg-white px-4 py-20 sm:px-6 md:py-28"
    >
      {/* Scales the whole 3-card fan down smoothly on mobile so it stays identical */}
      <div className="relative flex w-full origin-center scale-[0.58] items-center justify-center sm:scale-75 md:scale-90 lg:scale-100">
        <div className="relative flex items-center justify-center">
          <PricingCard
            plan={starter}
            cardRef={leftCardRef}
            className="absolute top-0 left-0 z-10"
          />
          <PricingCard
            plan={pro}
            cardRef={centerCardRef}
            className="relative z-20"
          />
          <PricingCard
            plan={proPlus}
            cardRef={rightCardRef}
            className="absolute top-0 left-0 z-10"
          />
        </div>
      </div>
    </section>
  );
}
