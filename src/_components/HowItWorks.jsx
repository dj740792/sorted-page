"use client";

import { useEffect, useRef, useState } from "react";

const DESKTOP_VIEWBOX = { w: 760, h: 1080 };
const MOBILE_VIEWBOX = { w: 390, h: 1240 };

const DESKTOP_VECTOR_D =
  "M 16 14 " +
  "C 245 68, 495 128, 504 206 " +
  "C 512 256, 434 282, 438 336 " +
  "C 442 396, 742 430, 744 504 " +
  "C 746 574, 108 552, 68 656 " +
  "C 32 748, 198 864, 342 968 " +
  "C 418 1024, 492 1054, 504 1068";

const MOBILE_VECTOR_D =
  "M 230 24 " +
  "C 110 85, 110 195, 220 285 " +
  "C 315 365, 315 475, 195 570 " +
  "C 95 650, 105 785, 235 885 " +
  "C 320 950, 295 1085, 175 1205";

const STEPS = [
  {
    id: "paste",
    progress: 0.1,
    leftWord: "PASTE",
    rightWord: "ONCE",
    svgSrc: "/svg/paste.svg",
    tilt: "-rotate-2",
    pillShift: "translate-x-4 sm:translate-x-16",
    text: "Drop in tracking links or IDs from any store—one order or a whole batch.",
  },
  {
    id: "match",
    progress: 0.42,
    leftWord: "AUTO",
    rightWord: "MATCH",
    svgSrc: "/svg/carrier.svg",
    tilt: "rotate-2",
    pillShift: "-translate-x-4 sm:-translate-x-16",
    text: "Detects the courier and stitches every scan into one clean timeline.",
  },
  {
    id: "status",
    progress: 0.69,
    leftWord: "LIVE",
    rightWord: "STATUS",
    svgSrc: "/svg/status.svg",
    tilt: "-rotate-2",
    pillShift: "translate-x-4 sm:translate-x-16",
    text: "Catch hub handoffs, customs holds, and early delays in one view.",
  },
  {
    id: "share",
    progress: 0.99,
    leftWord: "SHARE",
    rightWord: "LINK",
    svgSrc: "/svg/shares.svg",
    tilt: "rotate-2",
    pillShift: "-translate-x-4 sm:-translate-x-16",
    text: "Send a clean status page whenever someone asks for an ETA.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const mascotRef = useRef(null);
  const markerRefs = useRef([]);
  const stepRefs = useRef([]);
  const [isMobile, setIsMobile] = useState(false);
  const [anchors, setAnchors] = useState([]);
  const [strokeWidth, setStrokeWidth] = useState(16);

  useEffect(() => {
    const syncViewport = () => {
      const mobile = window.innerWidth < 640;
      const nextStroke = window.innerWidth >= 1280 ? 24 : mobile ? 14 : 16;

      setIsMobile((prev) => (prev === mobile ? prev : mobile));
      setStrokeWidth((prev) => (prev === nextStroke ? prev : nextStroke));
    };

    syncViewport();
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const mascot = mascotRef.current;
    if (!section || !path || !mascot) return;

    const activeBox = isMobile ? MOBILE_VIEWBOX : DESKTOP_VIEWBOX;
    const length = path.getTotalLength();
    const coords = STEPS.map((step) =>
      path.getPointAtLength(length * step.progress)
    );

    setAnchors(
      coords.map((pt) => ({
        leftPct: Math.min(82, Math.max(18, (pt.x / activeBox.w) * 100)),
        topPct: (pt.y / activeBox.h) * 100,
      }))
    );

    path.style.strokeDasharray = `${length}`;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = rect.height + vh * 0.4;
      const raw = (vh * 0.8 - rect.top) / total;
      const p = Math.min(1, Math.max(0, raw));

      path.style.strokeDashoffset = `${length * (1 - p)}`;

      const pt = path.getPointAtLength(length * p);
      mascot.setAttribute("x", `${pt.x - 25}`);
      mascot.setAttribute("y", `${pt.y - 25}`);

      STEPS.forEach((step, i) => {
        const marker = markerRefs.current[i];
        const card = stepRefs.current[i];
        const local = Math.min(
          1,
          Math.max(0, (p - (step.progress - 0.06)) / 0.07)
        );

        if (marker) {
          marker.style.opacity = `${local}`;
          marker.style.transform = `translate(${coords[i].x}px, ${coords[i].y}px) scale(${0.25 + local * 0.75})`;
          marker.style.transformBox = "fill-box";
          marker.style.transformOrigin = "center";
        }
        if (card) {
          card.style.opacity = `${local}`;
          card.style.transform = `translate(-50%, -50%) translateY(${(1 - local) * 14}px) scale(${0.95 + local * 0.05})`;
        }
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isMobile]);

  const activeBox = isMobile ? MOBILE_VIEWBOX : DESKTOP_VIEWBOX;
  const activePathD = isMobile ? MOBILE_VECTOR_D : DESKTOP_VECTOR_D;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 md:px-8 md:py-32 xl:max-w-380 xl:px-12"
    >
      <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-[#37C1FD] md:mb-16 md:text-5xl lg:text-6xl xl:text-7xl">
        How it works
      </h2>

      <div className="relative mx-auto w-full max-w-97.5 sm:max-w-240 xl:max-w-7xl">
        <svg
          viewBox={`0 0 ${activeBox.w} ${activeBox.h}`}
          fill="none"
          className="h-auto w-full overflow-visible"
        >
          <path
            d={activePathD}
            stroke="#EBF4FF"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            ref={pathRef}
            d={activePathD}
            stroke="#37C1FD"
            strokeWidth={strokeWidth}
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
              className="pointer-events-none absolute z-10 flex w-max max-w-[92vw] -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            >
              <div className="flex items-center gap-1.5 sm:gap-3">
                <span className="text-lg font-extrabold tracking-tight text-[#37C1FD] sm:text-4xl md:text-5xl xl:text-6xl">
                  {step.leftWord}
                </span>

                <img
                  src={step.svgSrc}
                  alt={`${step.leftWord} ${step.rightWord}`}
                  className="h-11 w-11 shrink-0 object-contain sm:h-20 sm:w-20 md:h-24 md:w-24 xl:h-28 xl:w-28"
                />

                <span className="text-lg font-extrabold tracking-tight text-[#37C1FD] sm:text-4xl md:text-5xl xl:text-6xl">
                  {step.rightWord}
                </span>
              </div>

              <div
                className={`-mt-2 max-w-52 rounded-full border-[1.5px] border-[#37C1FD] bg-white px-3.5 py-1.5 text-center text-[10px] font-medium leading-snug text-[#37C1FD] shadow-sm sm:-mt-3 sm:max-w-67.5 sm:px-5 sm:py-2.5 sm:text-left sm:text-xs xl:max-w-77.5 xl:text-sm ${step.tilt} ${step.pillShift}`}
              >
                {step.text}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
