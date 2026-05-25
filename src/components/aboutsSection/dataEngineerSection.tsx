import React from "react";

const leftCards = [
  {
    image: "/aboutImgs/data-pipelines.png",
    description:
      "Build and operate scalable & streaming data pipelines.",
  },
  {
    image: "/aboutImgs/ETL-as-a-Service.png",
    description:
      "Provide ETL-as-a-Service customized to your business logic.",
  },
  {
    image: "/aboutImgs/data-for-analytics.png",
    description:
      "Deliver organized and clean data ready for analytics and BI tools.",
  },
];

const rightCards = [
  {
    image: "/aboutImgs/data-visualizations.png",
    description:
      "Design dynamic dashboards and data visualizations",
  },
  {
    image: "/aboutImgs/data-agents.png",
    description:
      "Deploy AI-driven data agents to automate workflows and processes.",
  },
  {
    image: "/aboutImgs/technical-support.png",
    description:
      "Provide dedicated technical support to ensure smooth and reliable operations.",
  },
];

export default function WhatWeDoSection() {
  return (
    <section className="relative overflow-hidden bg-[#071126] py-24 text-white">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* HEADING */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          
          {/* BORDER BOX */}
          <div className="mb-6 flex justify-center">
            <div
              className="
                inline-flex items-center
                rounded-full
                border border-cyan-400/30
                bg-cyan-500/10
                px-5 py-2
                backdrop-blur-sm
              "
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400 sm:text-sm">
                What We Do
              </p>
            </div>
          </div>

          {/* TITLE */}
            <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                Comprehensive{" "}
                <span className="text-cyan-400">
                    Data Engineering
                </span>{" "}
                for Modern Enterprises
            </h2>
        </div>

        {/* MAIN CONTENT */}
{/* MAIN CONTENT */}
<div className="grid items-stretch gap-6 lg:grid-cols-[0.8fr_500px_0.8fr]">
  
  {/* LEFT CARDS */}
  <div className="flex flex-col justify-between gap-9 max-w-[320px]">
    {leftCards.map((card, index) => (
      <div
        key={index}
        className="
          rounded-3xl border border-white/10
          bg-white/5 p-4
          backdrop-blur-sm
          transition-all duration-300
          hover:border-cyan-400
          hover:bg-white/10
        "
      >
        {/* IMAGE */}
        <div
          className="
            mb-3 flex h-16 w-16
            items-center justify-center
            overflow-hidden rounded-2xl
            border border-cyan-400/40
            bg-cyan-500/10
            shadow-[0_0_20px_rgba(34,211,238,0.15)]
          "
        >
          <img
            src={card.image}
            alt="Service"
            className="h-full w-full object-cover"
          />
        </div>

        {/* TEXT */}
        <p className="text-sm leading-6 text-slate-300">
          {card.description}
        </p>
      </div>
    ))}
  </div>

  {/* CENTER VIDEO */}
  <div className="relative flex h-full justify-center">
    
    {/* GLOW */}
    <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-3xl" />

    {/* VIDEO */}
    <div
      className="
        relative z-10
        h-full
        overflow-hidden
        rounded-[32px]
        border border-white/10
        shadow-2xl
        w-full max-w-[500px]
      "
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="h-full w-full object-cover"
      >
        <source src="/videos/what-we-do.mp4" type="video/mp4" />
      </video>
    </div>
  </div>

  {/* RIGHT CARDS */}
  <div className="flex flex-col justify-between gap-9 max-w-[320px]">
    {rightCards.map((card, index) => (
      <div
        key={index}
        className="
          rounded-3xl border border-white/10
          bg-white/5 p-4
          backdrop-blur-sm
          transition-all duration-300
          hover:border-cyan-400/40
          hover:bg-white/10
        "
      >
        {/* IMAGE */}
        <div
          className="
            mb-3 flex h-16 w-16
            items-center justify-center
            overflow-hidden rounded-2xl
            border border-cyan-400
            bg-cyan-500/10
            shadow-[0_0_20px_rgba(34,211,238,0.15)]
          "
        >
          <img
            src={card.image}
            alt="Service"
            className="h-full w-full object-cover"
          />
        </div>

        {/* TEXT */}
        <p className="text-sm leading-6 text-slate-300">
          {card.description}
        </p>
      </div>
    ))}
  </div>
</div>
      </div>
    </section>
  );
}