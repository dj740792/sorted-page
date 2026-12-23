const cards = [
  {
    id: "main",
    variant: "solid",
    className: "aspect-square md:col-span-2 md:aspect-[462/193]",
    title: "Paste once, see everything.",
    text: "Drop in tracking numbers from any site and check every order on one board.",
    art: ""
  },
  {
    id: "side",
    variant: "outline",
    className: "aspect-[216/193]",
    title: "Every courier, one timeline.",
    text: "Follow each package from the warehouse to the door in one place.",
    art: "/svg/timeline1.svg",
  },
  {
    id: "bulk",
    variant: "outline",
    className: "aspect-[216/193]",
    title: "Built for bulk orders.",
    text: "Track dozens of shipments at once without messy spreadsheets.",
    art: "/svg/bulk.svg",
  },
  {
    id: "share",
    variant: "outline",
    className: "aspect-[216/193]",
    title: "Share updates in a click",
    text: "Send a clean status link whenever someone asks for an ETA.",
    art: "/svg/share.svg",
  },
  {
    id: "delays",
    variant: "solid",
    className: "aspect-[216/193]",
    title: "Spot delays early.",
    text: "Get a heads-up the moment a package slips behind schedule.",
    art: "/svg/delays.svg",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto w-full max-w-6xl px-5 py-20 md:pt-28"
    >
      <h2 className="mb-8 text-center text-2xl font-medium tracking-tight md:mb-10 md:text-left">
        Features
      </h2>

      <div className="mx-auto grid w-full max-w-[360px] grid-cols-1 items-start gap-5 md:max-w-none md:grid-cols-3 md:gap-7">
        {cards.map((card) => {
          const solid = card.variant === "solid";

          return (
            <article
              key={card.id}
              className={`relative overflow-hidden rounded-3xl p-5 md:p-6 lg:rounded-4xl lg:p-7 ${
                solid
                  ? "bg-[#37C1FD] text-white"
                  : "border-[1.5px] border-[#37C1FD] bg-white text-[#1a1a1a]"
              } ${card.className}`}
            >
              <div className="relative z-10">
                {card.title && (
                  <h3 className="text-xl leading-tight font-normal tracking-tight md:text-2xl xl:text-[28px]">
                    {card.title}
                  </h3>
                )}

                {card.text && (
                  <p
                    className={`mt-2 max-w-[30ch] text-xs leading-snug md:text-sm ${
                      solid ? "text-white/85" : "text-black/50"
                    }`}
                  >
                    {card.text}
                  </p>
                )}
              </div>

              {card.art && (
                <img
                  src={card.art}
                  alt=""
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full"
                />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
