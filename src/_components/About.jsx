"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function About() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const warehouseRef = useRef(null);
  const homeRef = useRef(null);
  const routeRef = useRef(null);
  const packageRef = useRef(null);
  const mascotRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const route = routeRef.current;
    const pkg = packageRef.current;
    const mascot = mascotRef.current;

    if (!section || !stage || !route || !pkg || !mascot) return;

    let lastWidth = 0;

    const mm = gsap.matchMedia();

    const setup = (isDesktop) => {
      const ctx = gsap.context(() => {
        const stageRect = stage.getBoundingClientRect();
        const routeRect = route.getBoundingClientRect();
        const pkgRect = pkg.getBoundingClientRect();
        const mascotRect = mascot.getBoundingClientRect();

        const startX = routeRect.left - stageRect.left - pkgRect.width * 0.25;
        const endX = routeRect.right - stageRect.left - pkgRect.width * 0.75;
        const travelDistance = Math.max(48, endX - startX);

        const routeCenterY =
          routeRect.top - stageRect.top + routeRect.height * 0.5;
        const pkgRestY = routeCenterY - pkgRect.height * 0.5;
        const mascotRestY = routeCenterY - mascotRect.height * 0.55;

        const mascotStartX =
          routeRect.left - stageRect.left - mascotRect.width * 0.35;
        const mascotEndX =
          routeRect.right - stageRect.left - mascotRect.width * 0.65;
        const mascotTravel = Math.max(48, mascotEndX - mascotStartX);

        const scrollDistance = Math.round(
          gsap.utils.clamp(360, 820, window.innerHeight * 0.8)
        );

        gsap.set(pkg, {
          left: startX,
          top: pkgRestY,
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          transformOrigin: "50% 50%",
        });

        gsap.set(mascot, {
          left: mascotStartX,
          top: mascotRestY,
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          transformOrigin: "50% 50%",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: isDesktop ? `+=${scrollDistance}` : "+=420",
            scrub: isDesktop ? 0.8 : 0.4,
            pin: isDesktop,
            pinSpacing: isDesktop,
            anticipatePin: isDesktop ? 1 : 0,
            invalidateOnRefresh: true,
          },
        });

        tl.to(pkg, { x: travelDistance, duration: 1, ease: "none" }, 0);

        tl.to(
          mascot,
          { x: mascotTravel, duration: 1.05, ease: "power1.inOut" },
          0.2
        ).to(
          mascot,
          {
            y: -8,
            repeat: 5,
            yoyo: true,
            duration: 0.105,
            ease: "sine.inOut",
          },
          0.2
        );

        tl.to(
          pkg,
          { scale: 0, opacity: 0, duration: 0.22, ease: "power2.in" },
          1.0
        );

        tl.to(
          mascot,
          { scale: 1.1, y: -4, duration: 0.16, ease: "power2.out" },
          1.12
        ).to(mascot, {
          scale: 1,
          y: 0,
          duration: 0.2,
          ease: "back.out(2)",
        });
      }, section);

      return ctx;
    };

    let activeCtx;

    mm.add("(min-width: 768px)", () => {
      activeCtx = setup(true);
      return () => activeCtx?.revert();
    });

    mm.add("(max-width: 767px)", () => {
      activeCtx = setup(false);
      return () => activeCtx?.revert();
    });

    // Only rebuild on actual horizontal width changes (ignores mobile URL bar height changes)
    const onResize = () => {
      const w = window.innerWidth;
      if (Math.abs(w - lastWidth) < 2) return;
      lastWidth = w;
      ScrollTrigger.refresh();
    };

    lastWidth = window.innerWidth;
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[420px] w-full items-end overflow-x-clip md:h-screen"
    >
      <div
        ref={stageRef}
        className="relative flex w-full items-end justify-between px-0 pb-2 sm:px-2 lg:px-4"
      >
        <div
          ref={warehouseRef}
          className="relative z-10 w-[34vw] max-w-135 min-w-24 shrink-0 sm:w-[35vw] md:w-[34vw] lg:w-[33vw] xl:w-[32vw]"
        >
          <img
            src="/svg/warehouse.svg"
            alt=""
            className="block h-auto w-full select-none"
          />
        </div>

        <div
          ref={routeRef}
          aria-hidden="true"
          className="pointer-events-none z-0 mb-[11vw] flex flex-1 items-center justify-between px-1.5 sm:mb-[10vw] sm:px-5 lg:mb-[9.5vw] lg:px-8 xl:mb-[8.5vw]"
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className="size-1.5 shrink-0 rounded-full bg-[#37C1FD] sm:size-2.5 lg:size-3"
            />
          ))}
        </div>

        <div
          ref={homeRef}
          className="relative z-10 w-[34vw] max-w-135 min-w-24 shrink-0 sm:w-[35vw] md:w-[34vw] lg:w-[33vw] xl:w-[32vw]"
        >
          <img
            src="/svg/home.svg"
            alt=""
            className="block h-auto w-full select-none"
          />
        </div>

        <div
          ref={packageRef}
          className="pointer-events-none absolute top-0 left-0 z-20 w-7 will-change-transform sm:w-9 md:w-11 lg:w-14"
        >
          <img
            src="/svg/package.svg"
            alt=""
            className="block h-auto w-full select-none"
          />
        </div>

        <div
          ref={mascotRef}
          className="pointer-events-none absolute top-0 left-0 z-30 w-8 will-change-transform sm:w-10 md:w-12 lg:w-18"
        >
          <img
            src="/svg/mascot.svg"
            alt=""
            className="block h-auto w-full select-none"
          />
        </div>
      </div>
    </section>
  );
}
