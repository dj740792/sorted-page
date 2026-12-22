"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function TrackButton({
  children = "Start tracking",
  className = "",
  onClick,
  peekDelayMs = 650,
}) {
  const rootRef = useRef(null);
  const underRef = useRef(null);
  const pillRef = useRef(null);
  const eyesRef = useRef(null);

  const [peeked, setPeeked] = useState(false);
  const isHoveredRef = useRef(false);
  const isPressedRef = useRef(false);
  const animControlsRef = useRef(null);
  const timeoutRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = rootRef.current;
        const under = underRef.current;
        const pill = pillRef.current;
        const eyes = eyesRef.current;
        if (!root || !under || !pill || !eyes) return;

        gsap.set(under, {
          autoAlpha: 0,
          y: -2,
          scaleY: 0.85,
          transformOrigin: "50% 0%",
        });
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

        const showPeek = () => {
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

        const hidePeek = () => {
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
            scale: 1,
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

        const pressDown = () => {
          gsap.to(pill, {
            y: 1.5,
            rotate: 0,
            scale: 0.98,
            duration: 0.1,
            ease: "power2.out",
            overwrite: "auto",
          });
        };

        animControlsRef.current = { showPeek, hidePeek, pressDown };

        const onEnter = (e) => {
          if (e.pointerType === "touch") return;
          isHoveredRef.current = true;
          showPeek();
        };

        const onLeave = (e) => {
          if (e.pointerType === "touch") return;
          isHoveredRef.current = false;
          isPressedRef.current = false;
          if (!peeked) hidePeek();
        };

        const onDown = () => {
          isPressedRef.current = true;
          pressDown();
        };

        const onUp = (e) => {
          isPressedRef.current = false;
          if (e.pointerType !== "touch" && isHoveredRef.current) {
            showPeek();
          }
        };

        root.addEventListener("pointerenter", onEnter);
        root.addEventListener("pointerleave", onLeave);
        root.addEventListener("pointerdown", onDown);
        root.addEventListener("pointerup", onUp);

        return () => {
          blink.kill();
          animControlsRef.current = null;
          root.removeEventListener("pointerenter", onEnter);
          root.removeEventListener("pointerleave", onLeave);
          root.removeEventListener("pointerdown", onDown);
          root.removeEventListener("pointerup", onUp);
        };
      });
    },
    { scope: rootRef },
  );

  useEffect(() => {
    const controls = animControlsRef.current;
    if (!controls) return;

    if (peeked || isHoveredRef.current) {
      controls.showPeek();
    } else if (!isPressedRef.current) {
      controls.hidePeek();
    }
  }, [peeked]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleClick = (e) => {
    setPeeked(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setPeeked(false);
    }, peekDelayMs);

    onClick?.(e);
  };

  return (
    <button
      ref={rootRef}
      type="button"
      onClick={handleClick}
      aria-pressed={peeked}
      className={`group relative inline-flex cursor-pointer select-none items-center justify-center rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D97729]/35 ${className}`}
    >
      <span
        ref={underRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0.5 inset-y-0 overflow-hidden rounded-2xl bg-[#009adc] opacity-0 will-change-transform"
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

      {/* Top layer: flat pill covers 100% at rest */}
      <span
        ref={pillRef}
        className="relative z-10 inline-flex items-center justify-center rounded-2xl border-[1.2px] border-white bg-[#37C1FD] px-7 py-3 text-sm font-extrabold tracking-[0.08em] text-white uppercase will-change-transform sm:px-8 sm:py-3.5 sm:text-base"
      >
        {children}
      </span>
    </button>
  );
}
