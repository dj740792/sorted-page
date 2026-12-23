"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const VIEWBOX_W = 760;
const VIEWBOX_H = 1080;

const VECTOR_38_D =
  "M 16 14 " +
  "C 245 68, 495 128, 504 206 " +
  "C 512 256, 434 282, 438 336 " +
  "C 442 396, 742 430, 744 504 " +
  "C 746 574, 108 552, 68 656 " +
  "C 32 748, 198 864, 342 968 " +
  "C 418 1024, 492 1054, 504 1068";

const STEPS = [
  {
    id: "paste",
    progress: 0.22,
    place: "left",
    title: "Paste your tracking numbers",
    text: "Drop in links or IDs from any store—one order or a whole batch.",
    icon: "paste",
  },
  {
    id: "match",
    progress: 0.48,
    place: "left",
    title: "Trace matches the carrier",
    text: "Detects the courier and stitches every scan into one timeline.",
    icon: "carrier",
  },
  {
    id: "status",
    progress: 0.72,
    place: "right",
    title: "See live status & ETAs",
    text: "Catch hub handoffs, customs holds, and early delays in one view.",
    icon: "status",
  },
  {
    id: "share",
    progress: 0.96,
    place: "right",
    title: "Share one link",
    text: "Send a clean status page whenever someone asks for an ETA.",
    icon: "share",
  },
];

function StepArt({ type }) {
  switch (type) {
    case "paste":
      return (
        <svg
          viewBox="0 0 84 60"
          className="h-9 w-auto shrink-0 sm:h-11"
          fill="none"
        >
          <rect x="6" y="10" width="44" height="42" rx="11" fill="#EBF4FF" />
          <rect x="14" y="20" width="28" height="7" rx="3.5" fill="#37C1FD" />
          <rect x="14" y="32" width="20" height="6" rx="3" fill="#C8DCFF" />
          <circle cx="64" cy="24" r="12" fill="#37C1FD" />
          <path
            d="M64 19V29M59 24H69"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "carrier":
      return (
        <svg
          viewBox="0 0 84 60"
          className="h-9 w-auto shrink-0 sm:h-11"
          fill="none"
        >
          <rect x="8" y="16" width="46" height="28" rx="9" fill="#37C1FD" />
          <rect x="54" y="24" width="20" height="20" rx="6" fill="#C8DCFF" />
          <circle cx="24" cy="46" r="6" fill="#EBF4FF" />
          <circle cx="62" cy="46" r="6" fill="#EBF4FF" />
          <rect x="16" y="24" width="22" height="5" rx="2.5" fill="#FFFFFF" />
        </svg>
      );
    case "status":
      return (
        <svg
          viewBox="0 0 84 60"
          className="h-9 w-auto shrink-0 sm:h-11"
          fill="none"
        >
          <rect x="8" y="25" width="68" height="10" rx="5" fill="#EBF4FF" />
          <rect x="8" y="25" width="48" height="10" rx="5" fill="#37C1FD" />
          <circle
            cx="20"
            cy="30"
            r="8"
            fill="#FFFFFF"
            stroke="#37C1FD"
            strokeWidth="3.5"
          />
          <circle cx="56" cy="30" r="9" fill="#37C1FD" />
          <circle cx="56" cy="30" r="3.5" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 84 60"
          className="h-9 w-auto shrink-0 sm:h-11"
          fill="none"
        >
          <rect x="10" y="14" width="52" height="32" rx="16" fill="#EBF4FF" />
          <circle cx="26" cy="30" r="7" fill="#37C1FD" />
          <rect x="38" y="27" width="18" height="6" rx="3" fill="#C8DCFF" />
          <circle cx="68" cy="20" r="8" fill="#37C1FD" />
          <path
            d="M65.5 20L67.5 22L71 18"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const mascotRef = useRef(null);
  const markerRefs = useRef([]);
  const stepRefs = useRef([]);
  const [anchors, setAnchors] = useState([]);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const mascot = mascotRef.current;
    if (!section || !path || !mascot) return;

    const length = path.getTotalLength();
    const coords = STEPS.map((step) =>
      path.getPointAtLength(length * step.progress),
    );
    setAnchors(
      coords.map((pt) => ({
        leftPct: (pt.x / VIEWBOX_W) * 100,
        topPct: (pt.y / VIEWBOX_H) * 100,
      })),
    );

    const ctx = gsap.context(() => {
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.set(mascot, {
        x: coords[0]?.x ?? 0,
        y: coords[0]?.y ?? 0,
        transformOrigin: "50% 50%",
      });
      markerRefs.current.forEach((el, i) => {
        if (!el || !coords[i]) return;
        gsap.set(el, {
          x: coords[i].x,
          y: coords[i].y,
          autoAlpha: 0,
          scale: 0.25,
          transformOrigin: "50% 50%",
        });
      });
      stepRefs.current.forEach((el) => {
        if (!el) return;
        gsap.set(el, { autoAlpha: 0, y: 12, scale: 0.96 });
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          end: "bottom 85%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      tl.fromTo(
        path,
        { strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          ease: "none",
          duration: 1,
          immediateRender: false,
        },
        0,
      );
      tl.to(
        mascot,
        {
          motionPath: {
            path,
            align: path,
            alignOrigin: [0.5, 0.5],
            autoRotate: false,
          },
          ease: "none",
          duration: 1,
          immediateRender: false,
        },
        0,
      );

      STEPS.forEach((step, i) => {
        const at = Math.max(0, step.progress - 0.02);
        const marker = markerRefs.current[i];
        const card = stepRefs.current[i];

        if (marker) {
          tl.fromTo(
            marker,
            { autoAlpha: 0, scale: 0.25 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.05,
              ease: "back.out(2.4)",
              immediateRender: false,
            },
            at,
          );
        }
        if (card) {
          tl.fromTo(
            card,
            { autoAlpha: 0, y: 12, scale: 0.96 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.09,
              ease: "power2.out",
              immediateRender: false,
            },
            at,
          );
        }
      });
    }, section);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 md:px-8 md:py-32 flex justify-center"
    >
      <h2 className="mb-12 text-center text-3xl  tracking-tight text-[#37C1FD] md:mb-16 md:text-left md:text-5xl lg:text-6xl xl:text-7xl font-bold">
        How it works
      </h2>

      <div className="relative mx-auto w-full max-w-[960px]">
        <svg
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          fill="none"
          className="h-auto w-full overflow-visible"
        >
          <path
            d={VECTOR_38_D}
            stroke="#EBF4FF"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            ref={pathRef}
            d={VECTOR_38_D}
            stroke="#37C1FD"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />


          {STEPS.map((step, i) => (
            <g
              key={step.id}
              ref={(el) => {
                markerRefs.current[i] = el;
              }}
            >
              <circle r="16" fill="#FFFFFF" stroke="#37C1FD" strokeWidth="6" />
            </g>
          ))}

          <image
            ref={mascotRef}
            href="/logo.svg"
            x="-25"
            y="-25"
            width="50"
            height="50"
          />
        </svg>

        {STEPS.map((step, i) => {
          const anchor = anchors[i];
          if (!anchor) return null;

          const isLeft = step.place === "left";

          return (
            <div
              key={step.id}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              style={{
                left: `${anchor.leftPct}%`,
                top: `${anchor.topPct}%`,
              }}
              className={`absolute z-10 flex w-[155px] -translate-y-1/2 items-start gap-2 sm:w-[215px] sm:gap-3 md:w-[270px] ${
                isLeft
                  ? "ml-5 flex-row text-left sm:ml-7"
                  : "-translate-x-[calc(100%+20px)] flex-row-reverse text-right sm:-translate-x-[calc(100%+28px)]"
              }`}
            >
              <StepArt type={step.icon} />
              <div>
                <h3 className="text-xs font-medium leading-tight tracking-tight text-[#1a1a1a] sm:text-base md:text-lg">
                  {step.title}
                </h3>
                <p className="mt-0.5 hidden text-xs leading-relaxed text-black/55 sm:block md:text-sm">
                  {step.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
