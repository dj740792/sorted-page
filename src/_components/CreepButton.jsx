"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function TrackButton({
  children = "Start tracking",
  className = "",
  onClick,
}) {
  const rootRef = useRef(null);
  const underRef = useRef(null);
  const pillRef = useRef(null);
  const eyesRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = rootRef.current;
        const under = underRef.current;
        const pill = pillRef.current;
        const eyes = eyesRef.current;
        if (!root || !under || !pill || !eyes) return;

   
        gsap.set(under, { autoAlpha: 0, y: -2, scaleY: 0.85, transformOrigin: "50% 0%" });
        gsap.set(eyes, { y: 14, autoAlpha: 0 });

        const blink = gsap.timeline({ repeat: -1, repeatDelay: 3.6 });
        blink
          .to(eyes, {
            scaleY: 0.14,
            transformOrigin: "50% 50%",
            duration: 0.08,
            ease: "power2.in",
          })
          .to(eyes, { scaleY: 1, duration: 0.14, ease: "power2.out" });

        const onEnter = () => {
          gsap.to(under, {
            autoAlpha: 1,
            y: 10,
            scaleY: 1,
            duration: 0.26,
            ease: "power3.out",
            overwrite: "auto",
          });
          gsap.to(pill, {
            y: -11,
            rotate: -5.5,
            transformOrigin: "16% 85%",
            duration: 0.32,
            ease: "back.out(1.7)",
            overwrite: "auto",
          });
          gsap.to(eyes, {
            y: -1,
            x: -3,
            autoAlpha: 1,
            duration: 0.28,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        const onLeave = () => {
          gsap.to(under, {
            autoAlpha: 0,
            y: -2,
            scaleY: 0.85,
            duration: 0.22,
            ease: "power2.in",
            overwrite: "auto",
          });
          gsap.to(pill, {
            y: 0,
            rotate: 0,
            duration: 0.26,
            ease: "power3.out",
            overwrite: "auto",
          });
          gsap.to(eyes, {
            y: 14,
            x: 0,
            autoAlpha: 0,
            duration: 0.2,
            ease: "power2.in",
            overwrite: "auto",
          });
        };

        const onDown = () => {
          gsap.to(pill, {
            y: 1.5,
            rotate: 0,
            scale: 0.98,
            duration: 0.1,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        const onUp = () => {
          gsap.to(pill, {
            y: -11,
            rotate: -5.5,
            scale: 1,
            duration: 0.2,
            ease: "back.out(1.8)",
            overwrite: "auto",
          });
        };

        root.addEventListener("pointerenter", onEnter);
        root.addEventListener("pointerleave", onLeave);
        root.addEventListener("pointerdown", onDown);
        root.addEventListener("pointerup", onUp);

        return () => {
          blink.kill();
          root.removeEventListener("pointerenter", onEnter);
          root.removeEventListener("pointerleave", onLeave);
          root.removeEventListener("pointerdown", onDown);
          root.removeEventListener("pointerup", onUp);
        };
      });
    },
    { scope: rootRef }
  );

  return (
    <button
      ref={rootRef}
      type="button"
      onClick={onClick}
      className={`group relative inline-flex cursor-pointer select-none items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D97729]/35 ${className}`}
    >
      {/* Under-layer: hidden at rest, drops out on hover with tall capsule eyes */}
      <span
        ref={underRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0.5 inset-y-0 overflow-hidden rounded-full bg-[#2B160D] opacity-0 will-change-transform"
      >
        <svg
          ref={eyesRef}
          viewBox="0 0 120 36"
          className="absolute right-5 bottom-0.5 h-5 w-16 opacity-0"
        >
          <rect x="20" y="7" width="16" height="24" rx="8" fill="#FAF4EC" />
          <rect x="64" y="7" width="16" height="24" rx="8" fill="#FAF4EC" />
        </svg>
      </span>

      {/* Top layer: flat warm terracotta/amber pill covers 100% at rest */}
      <span
        ref={pillRef}
        
        className="relative z-10 inline-flex items-center justify-center rounded-full border-[1.2px] border-[#2B160D] bg-[#F28C28] px-7 py-3 text-sm font-extrabold tracking-[0.08em] text-[#ffffff] uppercase will-change-transform sm:px-8 sm:py-3.5 sm:text-base"
      >
        {children}
      </span>
    </button>
  );
}
