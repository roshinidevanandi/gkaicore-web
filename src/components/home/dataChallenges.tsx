import React from "react";

export default function DataChallenges() {
  const cards = [
    {
      title:
        "Large volumes of data that aren’t optimized for actionable insights.",
      image: "/logos/Large-data.png",
      side: "left",
    },

    {
      title:
        "Costly infrastructure setups that fail to scale with your business needs.",
      image: "/logos/infrastructure.png",
      side: "right",
    },

    {
      title:
        "Spending hours on manual reporting instead of actionable insights.",
      image: "/logos/manual-reporting.png",
      side: "left",
    },

    {
      title:
        "AI projects that stall at the proof-of-concept stage.",
      image: "/logos/AI-projects.png",
      side: "right",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#071126] px-6 py-24 text-white md:px-10">

      {/* BACKGROUND GLOWS */}
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">

        {/* HEADING */}
        <div className="text-center">

          <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            Are These Data Mistakes Holding
            <br />

            <span className="text-cyan-400">
              Your Business Back?
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-sm leading-7 text-white/70 lg:text-[15px]">
            We’ve identified the most common data engineering and AI
            bottlenecks businesses face today. These hidden issues slow
            growth, increase costs, and prevent teams from unlocking
            real business intelligence.
          </p>
        </div>

        {/* DESKTOP LAYOUT */}
        <div className="mt-24 hidden items-center justify-between gap-10 lg:flex">

          {/* LEFT CARDS */}
          <div className="flex w-full max-w-[340px] flex-col gap-8">

            {cards
              .filter((card) => card.side === "left")
              .map((card, index) => (
                <div
                  key={index}
                  className="
                    rounded-3xl
                    border
                    border-cyan-400/20
                    bg-white/5
                    p-5
                    backdrop-blur-xl
                    shadow-[0_0_40px_rgba(34,211,238,0.08)]
                    transition-all
                    duration-500
                    ease-out
                    hover:-translate-y-2
                    hover:scale-[1.03]
                    hover:border-cyan-400/50
                  "
                >

                  {/* IMAGE + TEXT SAME DIV */}
                  <div className="flex items-center gap-4">

                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-16 w-16 object-contain"
                    />

                    <p className="text-sm leading-6 text-white/70">
                      {card.title}
                    </p>
                  </div>
                </div>
              ))}
          </div>

          {/* CENTER ROBOT */}
          <div className="relative flex flex-col items-center justify-center">

            {/* QUESTION MARK */}
            <div className="absolute -left-8 top-0 text-[220px] font-black leading-none text-red-500/90 blur-[1px]">
              ?
            </div>

            {/* ROBOT IMAGE */}
            <img
              src="/logos/Data-Mistakes.png"
              alt="AI Robot"
              className="relative z-10 h-[420px] w-auto object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.25)]"
            />
          </div>

          {/* RIGHT CARDS */}
          <div className="flex w-full max-w-[340px] flex-col gap-8">

            {cards
              .filter((card) => card.side === "right")
              .map((card, index) => (
                <div
                  key={index}
                  className="
                    rounded-3xl
                    border
                    border-cyan-400/20
                    bg-white/5
                    p-5
                    backdrop-blur-xl
                    shadow-[0_0_40px_rgba(34,211,238,0.08)]
                    transition-all
                    duration-500
                    ease-out
                    hover:-translate-y-2
                    hover:scale-[1.03]
                    hover:border-cyan-400/50
                  "
                >

                  {/* IMAGE + TEXT SAME DIV */}
                  <div className="flex items-center gap-4">

                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-16 w-16 object-contain"
                    />

                    <p className="text-sm leading-6 text-white/70">
                      {card.title}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* MOBILE + TABLET */}
        <div className="mt-20 flex flex-col gap-6 lg:hidden">

          {/* ROBOT */}
          <div className="relative flex justify-center">

            <div className="absolute left-1/2 top-0 -translate-x-[110px] text-[140px] font-black leading-none text-red-500/90 blur-[1px]">
              ?
            </div>

            <img
              src="/logos/Data-Mistakes.png"
              alt="AI Robot"
              className="relative z-10 h-[240px] w-auto object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.25)]"
            />
          </div>

          {/* MOBILE CARDS */}
          {cards.map((card, index) => (
            <div
              key={index}
              className="
                rounded-3xl
                border
                border-cyan-400/20
                bg-white/5
                p-5
                backdrop-blur-xl
                shadow-[0_0_40px_rgba(34,211,238,0.08)]
              "
            >

              <div className="flex items-center gap-4">

                <img
                  src={card.image}
                  alt={card.title}
                  className="h-16 w-16 object-contain"
                />

                <p className="text-sm leading-6 text-white/70">
                  {card.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* BUTTON */}
        <div className="mt-16 flex justify-center">

          <a
            href="/contact"
            className="rounded-full border border-cyan-400 bg-cyan-400/10 px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_30px_rgba(34,211,238,0.45)]"
          >
            Get a Free Data Audit
          </a>
        </div>

      </div>
    </section>
  );
}