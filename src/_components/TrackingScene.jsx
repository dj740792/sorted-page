"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export default function TrackingScene() {
  const sectionRef = useRef(null);
  const packageRef = useRef(null);
  const mascotRef = useRef(null);
  const foundRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const packageEl = packageRef.current;
      const mascotEl = mascotRef.current;
      const foundEl = foundRef.current;

      gsap.set(foundEl, {
        opacity: 0,
        y: 12,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // PACKAGE MOVES FIRST
      tl.to(packageEl, {
        motionPath: {
          path: "#trackingPath",
          align: "#trackingPath",
          alignOrigin: [0.5, 0.5],
          start: 0,
          end: 1,
        },
        duration: 1,
        ease: "none",
      });

      // MASCOT FOLLOWS BEHIND
      tl.to(
        mascotEl,
        {
          motionPath: {
            path: "#trackingPath",
            align: "#trackingPath",
            alignOrigin: [0.5, 0.5],
            start: 0,
            end: 1,
          },
          duration: 1,
          ease: "none",
        },
        "<0.35",
      );

      // PACKAGE DISAPPEARS
      tl.to(packageEl, {
        scale: 0,
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
      });

      // MASCOT REACTS
      tl.to(mascotEl, {
        scale: 1.08,
        duration: 0.2,
        ease: "power2.out",
      });

      tl.to(mascotEl, {
        scale: 1,
        duration: 0.2,
        ease: "back.out(2)",
      });

      // FOUND YA
      tl.to(foundEl, {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden flex items-end "
    >
      <div className="absolute left-[2%]  z-10  min-w-[30vw] w-[33vw]">
        <img src="/svg/warehouse.svg" alt="" className="h-auto w-full" />
      </div>

      <div className="absolute right-[2%]  z-10 min-w-[30vw] w-[33vw] ">
        <img src="/svg/customer.svg" alt="" className="h-auto w-full" />
      </div>

      {/* ROUTE */}
      <svg
        className="  absolute left-[32%] right-[12%] top-[68%] h-4 "
        viewBox="0 0 2000 18"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          id="trackingPath"
          d="M 8 8 H 800"
          stroke="#2468F9"
          strokeWidth="9"
          strokeDasharray="1 36"
          strokeLinecap="round"
        />
      </svg>

      <div
        ref={packageRef}
        className="absolute left-[12%] top-[calc(68%-20px)] z-20 w-12 sm:w-16"
      >
        <img src="/svg/package.svg" alt="" className="h-auto w-full" />
      </div>

      <div
        ref={mascotRef}
        className="absolute left-[12%] top-[calc(48%-24px)] z-30 w-14 sm:w-20"
      >
        <img src="/svg/mascot.svg" alt="" className="h-auto w-full" />
      </div>

    
    </section>
  );
}
