"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CreepButton from "./CreepButton";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const logoRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const logo = logoRef.current;

    if (!logo) return;

    const eyes = [leftEyeRef.current, rightEyeRef.current];
    const moveEyes = eyes.map((eye) =>
      gsap.quickTo(eye, "x", { duration: 0.08, ease: "power3.out" }),
    );
    const moveEyesY = eyes.map((eye) =>
      gsap.quickTo(eye, "y", { duration: 0.08, ease: "power3.out" }),
    );

    const handlePointerMove = (event) => {
      const rect = logo.getBoundingClientRect();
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

      moveEyes.forEach((moveEye) => moveEye(x));
      moveEyesY.forEach((moveEyeY) => moveEyeY(y));
    };

    const resetEyes = () => {
      moveEyes.forEach((moveEye) => moveEye(0));
      moveEyesY.forEach((moveEyeY) => moveEyeY(0));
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
  const container = containerRef.current;
  if (!container) return;


  const mm = gsap.matchMedia();

  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(
      container,
      { clipPath: "inset(0% 0% 0% 0% round 74px)" },
      {
        clipPath: "inset(0% 6% 0% 6% round 56px)", 
        ease: "none", 
        scrollTrigger: {
          trigger: container,
          start: "top 90%",
          end: "top 15%",
          scrub: 0.8,
        },
      }
    );
  });

  return () => mm.revert();
}, []);

  return (
    <section className="min-h-screen overflow-hidden  px-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center pt-32 text-center sm:pt-36 lg:pt-30 xl:pt-30 ">
        <h1 className="text-[clamp(5rem,12vw,6rem)] leading-[0.9] tracking-[-0.015em] text-[#37C1FD]">
          <span className="block uppercase">Lost in transit?</span>

          <span className="mt-1 block text-[#39b2e6] uppercase ml-[12%]">
            not anymore.
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-base leading-relaxed text-[#37C1FD] sm:text-lg">
          Trace keeps you in the loop from pickup to delivery.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <CreepButton />
        </div>
      </div>

      <div
        ref={containerRef}
        className="mx-auto mt-14 flex w-full justify-center rounded-[74px] bg-[#37C1FD] p-9 sm:mt-18"
      >
        <div ref={logoRef} className="relative w-[min(100vw,620px)] ">
          <svg
            viewBox="0 0 512 512"
            className="block h-auto w-full"
            fill="none"
          >
            <path
              fill="#ffffff "
              d="M 85 128 C 85 48 158 0 240 0 C 282 0 318 22 332 58 C 378 36 446 28 486 42 C 514 52 508 82 478 100 C 446 118 398 128 358 128 C 420 170 452 246 452 320 C 452 434 366 512 248 512 L 42 512 C 16 512 0 494 0 468 L 0 302 C 0 218 34 162 85 128 Z"
            />

            <g fill="#37C1FD" stroke="none">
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
