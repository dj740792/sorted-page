"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const cards = [
  {
    id: "main",
    variant: "solid",
    title: "Paste once, see everything.",
    text: "Drop in tracking numbers from any site and check every order on one board.",
    art: "/svg/links.svg",
  },
  {
    id: "side",
    variant: "outline",
    title: "Every courier, one timeline.",
    text: "Follow each package from the warehouse to the door in one place.",
    art: "/svg/timeline1.svg",
  },
  {
    id: "bulk",
    variant: "outline",
    title: "Built for bulk orders.",
    text: "Track dozens of shipments at once without messy spreadsheets.",
    art: "/svg/bulk.svg",
  },
  {
    id: "share",
    variant: "outline",
    title: "Share updates in a click",
    text: "Send a clean status link whenever someone asks for an ETA.",
    art: "/svg/share.svg",
  },
  {
    id: "delays",
    variant: "solid",
    title: "Spot delays early.",
    text: "Get a heads-up the moment a package slips behind schedule.",
    art: "/svg/delays.svg",
  },
];

export default function Features() {
  const root = useRef(null);

   useGSAP(
    () => {
      const cardEls = gsap.utils.toArray("article");

      // People who prefer less motion just see the cards
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(cardEls, { visibility: "visible" });
        return;
      }

      // Starting poses: each card is small and low, the picture is below the card's floor
      gsap.set(cardEls, { scale: 0.6, yPercent: 20, transformOrigin: "50% 100%" });
      gsap.set("article img", { yPercent: 45, scale: 0.8, transformOrigin: "50% 100%" });
      gsap.set("article h3, article p", { y: 18 });

      // When cards reach the screen, pop them up one after another.
      // "clamp" makes sure the last row still pops even if the page ends before the line.
      ScrollTrigger.batch(cardEls, {
        start: "clamp(top 75%)",
        once: true,
        onEnter: (cards) => {
          gsap.set(cards, { visibility: "visible" });
          gsap.to(cards, { scale: 1, yPercent: 0, duration: 0.8, ease: "back.out(1.6)", stagger: 0.1 });
          gsap.to(
            cards.map((card) => card.querySelector("img")),
            { scale: 1, yPercent: 0, duration: 0.8, ease: "back.out(2)", stagger: 0.1, delay: 0.18 }
          );
          gsap.to(
            cards.flatMap((card) => [...card.querySelectorAll("h3, p")]),
            { y: 0, duration: 0.6, ease: "power3.out", stagger: 0.04, delay: 0.12 }
          );
        },
      });
    },
    { scope: root }
  );
  return (
    <section
      ref={root}
      id="features"
      className="mx-auto w-full max-w-6xl xl:max-w-[70vw] px-5 py-20 md:pt-28 xl:pt-34"
    >
      <h2 className="mb-8 text-center text-3xl lg:text-5xl xl:text-7xl font-medium tracking-tight md:mb-10 md:text-left">
        Features
      </h2>

      <div className="mx-auto flex w-full max-w-70 flex-col gap-5 md:max-w-none md:grid md:grid-cols-3 md:grid-rows-[318px_318px] md:gap-7">
        {cards.map((card) => {
          const solid = card.variant === "solid";
          const desktopSpan =
            card.id === "main"
              ? "md:col-span-2"
              : card.id === "side"
                ? "md:col-start-3 md:row-start-1"
                : "";

          return (
            <article
              key={card.id}
              className={`invisible relative h-62.5 overflow-hidden rounded-3xl p-5 md:aspect-auto md:h-79.5 md:p-6 ${desktopSpan} ${
                solid
                  ? "bg-[#37C1FD] text-white"
                  : "border-[1.5px] border-[#37C1FD] bg-white text-[#1a1a1a]"
              }`}
            >
              <div className="relative z-10">
                <h3 className="text-[20px] leading-tight font-normal tracking-tight md:text-2xl xl:text-[28px]">
                  {card.title}
                </h3>
                <p
                  className={`mt-2 max-w-[30ch] text-[11px] leading-snug md:text-sm ${
                    solid ? "text-white/85" : "text-black/50"
                  }`}
                >
                  {card.text}
                </p>
              </div>

              {card.art && (
                <img
                  src={card.art}
                  alt=""
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] w-full object-contain object-bottom md:h-auto md:w-full"
                />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}