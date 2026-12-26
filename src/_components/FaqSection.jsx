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
      <style>{`
        @keyframes trace-blink {
          0%, 40%, 100% { transform: scaleY(1); }
          18% { transform: scaleY(0.12); }
        }
        .group:hover .trace-eye {
          animation: trace-blink 1.4s ease-in-out infinite;
          transform-origin: center;
        }
      `}</style>

      <div className="mx-auto w-full max-w-6xl xl:max-w-380">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8 xl:gap-10">
          {/* Left CTA Card */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#37C1FD] p-6 text-white sm:p-8 md:col-span-4 md:min-h-75 xl:col-span-3 xl:p-9">
            <div>
              <h2 className="text-2xl font-medium leading-tight tracking-tight sm:text-3xl xl:text-4xl">
                Still have questions about Us?
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-white/90 sm:text-sm xl:text-base">
                We are happy to walk you through more of your queries, so feel
                free to reach out and book a call with us.
              </p>
            </div>

            <a
              href="#track"
              className="group mt-8 inline-flex w-full items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3 text-sm font-medium text-[#37C1FD] sm:w-fit sm:justify-center sm:text-base"
            >
              <span>Track your package</span>

              <span className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full bg-[#37C1FD] px-3.5">
                <span className="trace-eye h-3.5 w-1.5 rounded-full bg-white" />
                <span
                  className="trace-eye h-3.5 w-1.5 rounded-full bg-white"
                  style={{ animationDelay: "0.04s" }}
                />
              </span>
            </a>
          </div>

          {/* Right FAQ Accordion */}
          <div className="flex flex-col gap-3.5 md:col-span-8 xl:col-span-9 xl:gap-4">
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
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-7 sm:py-5 xl:px-9 xl:py-6"
                  >
                    <span className="text-base font-medium leading-snug sm:text-lg xl:text-xl">
                      {item.q}
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#37C1FD] xl:h-9 xl:w-9">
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
                      <p className="px-5 pb-5 pr-14 text-sm leading-relaxed text-white/90 sm:px-7 sm:pb-6 sm:pr-16 xl:px-9 xl:pb-7 xl:text-base">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
