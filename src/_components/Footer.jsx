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
  const mascotWrapRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  useEffect(() => {
    const mascotWrap = mascotWrapRef.current;
    if (!mascotWrap) return;

    const eyes = [leftEyeRef.current, rightEyeRef.current].filter(Boolean);
    const moveEyesX = eyes.map((eye) =>
      gsap.quickTo(eye, "x", { duration: 0.08, ease: "power3.out" }),
    );
    const moveEyesY = eyes.map((eye) =>
      gsap.quickTo(eye, "y", { duration: 0.08, ease: "power3.out" }),
    );

    const handlePointerMove = (event) => {
      const rect = mascotWrap.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy);

      if (distance === 0) return;

      const sensitivity = Math.min(
        1,
        distance / (Math.max(rect.width, rect.height) * 0.22),
      );
      const angle = Math.atan2(dy, dx);
      const x = Math.cos(angle) * 18 * sensitivity;
      const y = Math.sin(angle) * 14 * sensitivity;

      moveEyesX.forEach((moveEye) => moveEye(x));
      moveEyesY.forEach((moveEye) => moveEye(y));
    };

    const resetEyes = () => {
      moveEyesX.forEach((moveEye) => moveEye(0));
      moveEyesY.forEach((moveEye) => moveEye(0));
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", resetEyes);
    window.addEventListener("blur", resetEyes);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", resetEyes);
      window.removeEventListener("blur", resetEyes);
      resetEyes();
    };
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    const scaleEl = scaleRef.current;
    const mascotEl = mascotWrapRef.current;
    if (!footer || !scaleEl || !mascotEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        scaleEl,
        { scale: 0.98, transformOrigin: "50% 100%" },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top 95%",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.fromTo(
        mascotEl,
        { yPercent: 38 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top 95%",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
    }, footer);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full px-4  sm:px-6 md:px-4 md:pt-12  xl:px-3 mb-0"
    >
      <div className="mx-auto w-full xl:max-w-[90vw]">
        <div
          ref={scaleRef}
          className="overflow-hidden rounded-t-2xl lg:rounded-t-[54px] bg-[#37C1FD] text-white shadow-sm"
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

          <div className="relative h-[clamp(140px,24vw,300px)] w-full overflow-hidden px-4 select-none sm:px-8 xl:px-12">
            <div
              ref={mascotWrapRef}
              aria-hidden="true"
              className="mx-auto w-[clamp(220px,42vw,520px)] will-change-transform"
            >
              <svg
                viewBox="0 0 512 512"
                className="block h-auto w-full"
                fill="none"
              >
                <path
                  fill="#ffffff"
                  d="M 85 128 C 85 48 158 0 240 0 C 282 0 318 22 332 58 C 378 36 446 28 486 42 C 514 52 508 82 478 100 C 446 118 398 128 358 128 C 420 170 452 246 452 320 C 452 434 366 512 248 512 L 42 512 C 16 512 0 494 0 468 L 0 302 C 0 218 34 162 85 128 Z"
                />

                <g fill="#37C1FD" stroke="none">
                  <rect
                    ref={leftEyeRef}
                    x="114"
                    y="190"
                    width="64"
                    height="104"
                    rx="32"
                  />

                  <rect
                    ref={rightEyeRef}
                    x="262"
                    y="190"
                    width="64"
                    height="104"
                    rx="32"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
