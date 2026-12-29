"use client";

import CreepButton from "./CreepButton";

export default function Hero() {
  return (
    <section className="min-h-screen overflow-hidden px-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center pt-32 text-center sm:pt-36 lg:pt-30 xl:pt-30">
        <h1 className=" font-[anton] text-[clamp(3rem,12vw,5.5rem)] leading-none tracking-[-0.015em] xl:mt-10 ">
          <span className="block uppercase text-[#0F2942]">Lost in transit?</span>

          <span className="mt-1 ml-[12%] block text-[#39b2e6] uppercase">
            not anymore.
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-base leading-relaxed text-[#0F2942] sm:text-lg">
          Trace keeps you in the loop from pickup to delivery.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <CreepButton />
        </div>
      </div>
    </section>
  );
}
