"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Which couriers and stores does Trace support?",
    a: "Paste tracking numbers or links from major global and regional carriers—Trace auto-detects the courier and stitches every scan into one timeline without manual setup.",
  },
  {
    q: "Can I paste a whole batch of tracking numbers at once?",
    a: "Yes. Drop in a single ID or a multi-line paste from a spreadsheet, and Trace groups every shipment onto one board so you can spot delays early.",
  },
  {
    q: "How does sharing a status link work?",
    a: "Each shipment or batch can generate a clean, read-only status view so buyers or teammates can check ETAs without digging through emails or raw carrier pages.",
  },
  {
    q: "Do I need an account or setup before pasting my first number?",
    a: "No—you can paste once to preview tracking right away, and only save a board if you want persistent timelines and shareable links across sessions.",
  },
  {
    q: "How often do tracking statuses update?",
    a: "Trace pulls fresh scan events from the carrier as soon as they are posted, so hub handoffs, customs holds, and delivery windows stay up to date in one view.",
  },
  {
    q: "Is Trace free to use for everyday shipments?",
    a: "You can paste, auto-match, and share status links right away with no credit card required—keeping personal orders and small batches simple from day one.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="faq"
      className="flex min-h-screen w-full items-center px-4 py-16 sm:px-6 md:px-8 md:py-24 xl:px-12"
    >
      <div className="mx-auto w-full max-w-4xl xl:max-w-5xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="text-xl font-medium text-[#37C1FD]/90 sm:text-2xl md:text-3xl">
            Need more answers?
          </p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#37C1FD] sm:text-3xl md:text-4xl xl:text-5xl">
            We are here to help you
          </h2>
        </div>

        <div className="flex flex-col gap-3.5 sm:gap-4">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-3xl bg-[#37C1FD] text-white transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-7 sm:py-5 xl:px-8 xl:py-6"
                >
                  <span className="text-base font-medium leading-snug sm:text-lg xl:text-xl">
                    {item.q}
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#37C1FD] sm:h-9 sm:w-9">
                    <svg
                      viewBox="0 0 16 16"
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                      fill="none"
                    >
                      <path
                        d="M8 3.2V12.8M3.2 8H12.8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pr-14 text-sm leading-relaxed text-white sm:px-7 sm:pb-6 sm:pr-16 xl:px-8 xl:pb-7 xl:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
