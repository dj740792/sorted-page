"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import CreepButton from "./CreepButton";

export default function Hero() {
  const logoRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  useEffect(() => {
    const logo = logoRef.current;

    if (!logo) return;

    const handleMouseMove = (e) => {
      const rect = logo.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;

      const angle = Math.atan2(dy, dx);

      const distance = Math.min(7, Math.sqrt(dx * dx + dy * dy) / 70);

      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      gsap.to([leftEyeRef.current, rightEyeRef.current], {
        x,
        y,
        duration: 0.18,
        ease: "power2.out",
        overwrite: true,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="min-h-screen overflow-hidden bg-white px-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center pt-32 text-center sm:pt-36 md:pt-40 ">
        <h1
          className="text-[clamp(5rem,12vw,6rem)] leading-[0.9] tracking-[-0.015em] text-[#494949]"
          
        >
          <span className="block uppercase">Lost in transit?</span>

          <span className="mt-1 block text-[#212121] uppercase ml-[12%]">
            not anymore.
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-base leading-relaxed text-[#494949] sm:text-lg">
          Trace keeps you in the loop from pickup to delivery.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <CreepButton />
        </div>
      </div>

      <div className="mt-14 flex justify-center sm:mt-18 bg-blue-600 rounded-[74px] p-9" >
        <div ref={logoRef} className="relative w-[min(100vw,620px)] ">
          <svg
            viewBox="0 0 512 512"
            className="block h-auto w-full"
            fill="none"
          >
            {/* Mascot silhouette matching trace.svg */}
            <path
              fill="#ffffff "
              d="M 85 128 C 85 48 158 0 240 0 C 282 0 318 22 332 58 C 378 36 446 28 486 42 C 514 52 508 82 478 100 C 446 118 398 128 358 128 C 420 170 452 246 452 320 C 452 434 366 512 248 512 L 42 512 C 16 512 0 494 0 468 L 0 302 C 0 218 34 162 85 128 Z"
            />

            {/* Shorter, wider mouse-tracking capsule eyes */}
            <g fill="#2468FA" stroke="none">
              <rect
                ref={leftEyeRef}
                x="114"
                y="204"
                width="64"
                height="104"
                rx="32"
              />

              <rect
                ref={rightEyeRef}
                x="262"
                y="204"
                width="64"
                height="104"
                rx="32"
              />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
