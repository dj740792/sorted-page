"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Track package", href: "#track" },
      { label: "Batch tracking", href: "#track" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Supported couriers", href: "#faq" },
      { label: "Shared links", href: "#faq" },
      { label: "Status updates", href: "#how-it-works" },
      { label: "Changelog", href: "#faq" },
    ],
  },
  {
    title: "Trace",
    links: [
      { label: "About", href: "#how-it-works" },
      { label: "Contact", href: "#faq" },
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
  { label: "Security", href: "#security" },
];

export default function FooterReveal() {
  const footerRef = useRef(null);
  const scaleRef = useRef(null);
  const giantRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    const scaleEl = scaleRef.current;
    const giantEl = giantRef.current;
    if (!footer || !scaleEl || !giantEl) return;

    const ctx = gsap.context(() => {
      gsap.set(scaleEl, {
        scale: 0.97,
        opacity: 0.4,
        transformOrigin: "50% 100%",
      });
      gsap.set(giantEl, { yPercent: 28 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: footer,
            start: "top 95%",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        .to(scaleEl, { scale: 1, opacity: 1, ease: "none", duration: 1 }, 0)
        .to(giantEl, { yPercent: 0, ease: "none", duration: 1 }, 0);
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full px-4 pt-8 pb-10 sm:px-6 md:px-8 md:pt-12 md:pb-14 xl:px-9"
    >
      <div className="mx-auto w-full  xl:max-w-[90vw]">
        <div
          ref={scaleRef}
          className="overflow-hidden rounded-3xl bg-[#37C1FD] text-white shadow-sm"
        >
          <div className="px-6 pt-10 pb-8 sm:px-10 sm:pt-12 md:px-12 xl:px-16 xl:pt-14">
            <div className="flex flex-col justify-between gap-10 border-b border-white/25 pb-10 md:flex-row md:items-start xl:gap-16">
              <div className="max-w-xs xl:max-w-sm">
                <a
                  href="#"
                  className="inline-flex items-center gap-2.5 text-white"
                >
                  <img
                    src="/logo.svg"
                    alt="Trace"
                    className="h-8 w-8 rounded-lg bg-white p-1"
                  />
                  <span className="text-xl font-bold tracking-tight">
                    Trace
                  </span>
                </a>
                <p className="mt-3 text-sm leading-relaxed text-white/90 xl:text-base">
                  Paste tracking numbers once, auto-match couriers, and share
                  one clean status timeline.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-12 xl:gap-20">
                {FOOTER_COLUMNS.map((col) => (
                  <div key={col.title}>
                    <h3 className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                      {col.title}
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {col.links.map((item) => (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            className="text-sm font-medium text-white/95 transition-colors hover:text-[#EBF4FF] xl:text-base"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-white/85 sm:flex-row sm:items-center sm:text-sm">
              <span>© 2026 Trace. All rights reserved.</span>
              <ul className="flex flex-wrap items-center gap-6">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="overflow-hidden px-4 leading-[0.82] select-none sm:px-8 xl:px-12">
            <span
              ref={giantRef}
              aria-hidden="true"
              className="block text-center text-[clamp(76px,18vw,260px)] font-extrabold tracking-[-0.06em] text-white/25"
            >
              TRACE
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
