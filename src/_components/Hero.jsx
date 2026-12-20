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
          className="text-[clamp(5rem,12vw,6rem)] leading-[0.9] tracking-[-0.015em] text-[#F28C28]"
          style={{ fontFamily: "var(--font-titan-one)" }}
        >
          <span className="block uppercase">Lost in transit?</span>

          <span className="mt-1 block text-[#8B4000] uppercase ml-[12%]">
            not anymore.
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-base leading-relaxed text-[#8B4000] sm:text-lg">
          Trace keeps you in the loop from pickup to delivery.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <CreepButton />
        </div>
      </div>

      <div className="mt-24 flex justify-center sm:mt-28">
        <div ref={logoRef} className="relative w-[min(100vw,720px)]">
          <svg
            viewBox="0 0 600 330"
            className="block h-auto w-full"
            fill="none"
          >
            <path fill="#F28C28" d="M 20 330 A 280 280 0 0 1 580 330 Z " />

            <g fill="white" stroke="none">
              <rect
                ref={leftEyeRef}
                x="190"
                y="105"
                width="58"
                height="115"
                rx="29"
              />

              <rect
                ref={rightEyeRef}
                x="352"
                y="105"
                width="58"
                height="115"
                rx="29"
              />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
