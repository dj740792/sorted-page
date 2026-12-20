"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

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
  

      <div className="mx-auto flex max-w-5xl flex-col items-center pt-32 text-center sm:pt-36 md:pt-40">
        <h1 className="text-[clamp(3rem,7vw,6rem)] font-medium leading-[0.9] tracking-[-0.065em] text-black">
          <span className="block">That pile of receipts?</span>

          <span className="mt-1 block text-neutral-500">Sorted.</span>
        </h1>

        <p className="mt-6 max-w-lg text-base leading-relaxed text-neutral-500 sm:text-lg">
          Snap your receipts and get a clean monthly expense report.
        </p>



        <div className="mt-8 flex items-center gap-3">
          <a
            href="#download"
            className="rounded-full bg-[#1460ed] px-7 py-3.5 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
          >
            Download app
          </a>

          <a
            href="#how"
            className="rounded-full border border-neutral-200 bg-white px-7 py-3.5 text-sm font-medium text-neutral-700 transition-all hover:border-neutral-300 hover:bg-neutral-50"
          >
            See how it works
          </a>
        </div>
      </div>



   
      <div className="mt-24 flex justify-center sm:mt-28">
        <div ref={logoRef} className="relative w-[min(70vw,620px)]">
          <svg
            viewBox="0 0 600 330"
            className="block h-auto w-full"
            fill="none"
          >
     
            <path fill="#212121" d="M 20 330 A 280 280 0 0 1 580 330 Z " />

 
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
