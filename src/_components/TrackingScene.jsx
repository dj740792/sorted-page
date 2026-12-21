"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function TrackingScene() {
  const isMounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const sectionRef = useRef(null);

  const packageRef = useRef(null);
  const mascotRef = useRef(null);
  const foundRef = useRef(null);
  const motionPathRef = useRef(null);

  useEffect(() => {
    if (!isMounted) return;

    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

    const ctx = gsap.context(() => {
      const packageEl = packageRef.current;
      const mascotEl = mascotRef.current;
      const foundEl = foundRef.current;
      const motionPathEl = motionPathRef.current;

      // Initial states
      gsap.set(packageEl, {
        x: 0,
        y: 0,
      });

      gsap.set(mascotEl, {
        x: 0,
        y: 0,
      });

      gsap.set(foundEl, {
        opacity: 0,
        y: 15,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1600",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      /*
        PACKAGE
        Starts at the warehouse and travels
        all the way to the customer.
      */
      tl.to(packageEl, {
        motionPath: {
          path: motionPathEl,
          align: motionPathEl,
          alignOrigin: [0.5, 0.5],
          start: 0,
          end: 1,
        },
        duration: 1,
        ease: "none",
      });

      /*
        MASCOT
        Follows the exact same route,
        but starts slightly later.
      */
      tl.to(
        mascotEl,
        {
          motionPath: {
            path: motionPathEl,
            align: motionPathEl,
            alignOrigin: [0.5, 0.5],
            start: 0,
            end: 1,
          },
          duration: 1,
          ease: "none",
        },
        "<0.3",
      );

      /*
        PACKAGE FOUND
        Package disappears behind the mascot.
      */
      tl.to(packageEl, {
        scale: 0,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });

      /*
        MASCOT REACTION
      */
      tl.to(mascotEl, {
        scale: 1.1,
        duration: 0.15,
        ease: "power2.out",
      });

      tl.to(mascotEl, {
        scale: 1,
        duration: 0.2,
        ease: "back.out(2)",
      });

      /*
        FOUND YA
      */
      tl.to(foundEl, {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMounted]);

  if (!isMounted) return null;

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* WAREHOUSE */}

      <div className="absolute bottom-[20%] left-[5%] z-10 w-[22vw] max-w-70">
        <img src="/svg/warehouse.svg" alt="" className="h-auto w-full" />
      </div>

      {/* CUSTOMER */}

      <div className="absolute bottom-[20%] right-[5%] z-10 w-[22vw] max-w-70">
        <img src="/svg/home.svg" alt="" className="h-auto w-full" />
      </div>

      {/* VISIBLE TRACKING PATH */}

      <div
        className="
          absolute
          left-[12%]
          right-[12%]
          top-[48%]
          z-0
        "
      >
        <img src="/svg/trackPath.svg" alt="" className="h-auto w-full" />
      </div>

      {/* INVISIBLE MOTION PATH */}

      <svg
        className="pointer-events-none absolute h-0 w-0 overflow-visible"
        viewBox="0 0 1037 16"
      >
        <path
          ref={motionPathRef}
          d="M 8 8 H 1029"
          fill="none"
        />
      </svg>

      {/* PACKAGE */}

      <div
        ref={packageRef}
        className="
          absolute
          left-[12%]
          top-[calc(48%-28px)]
          z-20
          w-12
          sm:w-16
        "
      >
        <img src="/svg/package.svg" alt="" className="h-auto w-full" />
      </div>

      {/* MASCOT */}

      <div
        ref={mascotRef}
        className="
          absolute
          left-[12%]
          top-[calc(48%-32px)]
          z-30
          w-14
          sm:w-20
        "
      >
        <img src="/svg/mascot.svg" alt="" className="h-auto w-full" />
      </div>

      {/* FOUND YA */}

      <div
        ref={foundRef}
        className="
          absolute
          left-1/2
          top-[28%]
          z-40
          -translate-x-1/2
        "
      >
        <p
          className="
            whitespace-nowrap
            text-4xl
            text-[#0088FF]
            sm:text-5xl
          "
          style={{
            fontFamily: "var(--font-titan-one)",
            opacity: 0,
            transform: "translateY(15px)",
          }}
        >
          Found ya.
        </p>
      </div>
    </section>
  );
}
