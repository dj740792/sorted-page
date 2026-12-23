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

      // People who prefer less motion just see the cards, no animation
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(cardEls, { visibility: "visible" });
        return;
      }

      // Starting poses (the cards are hidden by the "invisible" class until they pop)
      cardEls.forEach((card) => {
        // the card starts small and low, anchored to its bottom edge
        gsap.set(card, { scale: 0.6, yPercent: 20, transformOrigin: "50% 100%" });
        // the illustration starts below the card's floor (the card's overflow hides it)
        gsap.set(card.querySelector("img"), { yPercent: 45, scale: 0.8, transformOrigin: "50% 100%" });
        // title and text start a little low
        gsap.set(card.querySelectorAll("h3, p"), { y: 18 });
      });

      // One card's pop. No opacity animation anywhere: things grow and land.
      function pop(card, delay) {
        gsap
          .timeline({
            delay,
            defaults: { ease: "power3.out" },
            onComplete: () => gsap.set(card, { clearProps: "transform" }),
          })
          .set(card, { visibility: "visible" }, 0)
          // the card springs up with a small overshoot
          .to(card, { scale: 1, yPercent: 0, duration: 0.8, ease: "back.out(1.6)" }, 0)
          // the illustration pops up from the floor a beat later, with more bounce
          .to(card.querySelector("img"), { yPercent: 0, scale: 1, duration: 0.8, ease: "back.out(2)" }, 0.18)
          // the text settles into place
          .to(card.querySelectorAll("h3, p"), { y: 0, duration: 0.6, stagger: 0.07 }, 0.12);
      }

      // Where a card sits on the page, ignoring the scale and offset we apply for the pop.
      // (ScrollTrigger would otherwise measure the shrunken card and fire too late.)
      const pageTop = (el) => {
        let y = 0;
        for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
        return y;
      };

      // Pop each card once its middle passes 80% of the way down the screen,
      // so the whole card is visible while it animates.
      // Cards that arrive together (a grid row) pop one after another.
      ScrollTrigger.batch(cardEls, {
        start: (self) =>
          Math.min(
            pageTop(self.trigger) + self.trigger.offsetHeight / 2 - window.innerHeight * 0.8,
            ScrollTrigger.maxScroll(window) - 2 // never wait for a line the page can't reach
          ),
        end: "max",
        once: true,
        onEnter: (batch) => batch.forEach((card, i) => pop(card, i * 0.1)),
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