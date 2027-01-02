"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CreepButton from "./CreepButton";

gsap.registerPlugin(ScrollTrigger);

const layers = [
  {
    key: "sky",
    src: "/hero-layers/01-sky-horizon1.svg",
    className: "bottom-[28%] xl:bottom-[30%] z-10",
    yPercent: -14,
  },
  {
    key: "back",
    src: "/hero-layers/02-back-mountain1.svg",
    className: "bottom-[22%] xl:bottom-0 z-20",
    yPercent: -26,
  },
  {
    key: "middle",
    src: "/hero-layers/03-middle-mountain1.svg",
    className: "bottom-[18%] xl:bottom-[-8%] z-30",
    yPercent: -42,
  },
  {
    key: "front",
    src: "/hero-layers/04-front-mountain1.svg",
    className: "bottom-[10%] xl:bottom-[-12%] z-40",
    yPercent: -58,
  },
];

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-anim]", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      layers.forEach((layer) => {
        const el = section.querySelector(`[data-layer="${layer.key}"]`);
        if (!el) return;

        gsap.to(el, {
          yPercent: layer.yPercent,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      gsap.to("[data-bridge-apron]", {
        yPercent: -58,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen flex-col justify-between overflow-x-clip bg-white"
    >
      <div
        data-hero-copy
        className="relative z-20 mx-auto flex max-w-7xl flex-col items-center px-5 pt-32 text-center sm:pt-36 lg:pt-30 xl:pt-30"
      >
        <h1
          data-hero-anim
          className="font-[anton] text-[clamp(3rem,8vw,5.5rem)] leading-none tracking-[-0.015em] sm:mt-12 mt-18 xl:mt-10"
        >
          <span className="block uppercase text-[#0F2942]">
            Lost in transit?
          </span>

          <span className="mt-1 ml-[12%] block text-[#39b2e6] uppercase">
            not anymore.
          </span>
        </h1>

        <p
          data-hero-anim
          className="mt-6 max-w-2xl text-sm leading-relaxed text-[#0F2942]  sm:text-sm md:text-md lg:text-lg"
        >
          One real-time dashboard for live ETAs, route updates, and instant
          delivery alerts.
        </p>

        <div data-hero-anim className="mt-8 flex items-center gap-3">
          <CreepButton />
        </div>
      </div>

      <div className="pointer-events-none relative mt-10 h-[36vh] min-h-65 w-full">
        {layers.map((layer) => (
          <img
            key={layer.key}
            data-layer={layer.key}
            src={layer.src}
            alt=""
            aria-hidden="true"
            draggable={false}
            className={`absolute inset-x-0 h-auto w-full select-none will-change-transform ${layer.className}`}
          />
        ))}
        <div
          data-bridge-apron
          aria-hidden="true"
          className="absolute hidden lg:block inset-x-0 bottom-[-10vh] z-40 h-[20vh] bg-[#0F2942] will-change-transform"
        />
      </div>
    </section>
  );
}
