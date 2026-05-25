import React from "react";

const processSteps = [
  {
    number: "01.",
    title: "Profile",
    description:
      "We review your data systems, challenges, and business goals to determine the right opportunities and requirements.",
  },
  {
    number: "02.",
    title: "Plan",
    description:
      "Our experts design a comprehensive blueprint that defines the pipeline architecture, data sources, cloud infrastructure, and business logic.",
  },
  {
    number: "03.",
    title: "Prepare",
    description:
      "We clean, standardize, and unify your data to maintain high quality, security, and consistency across all sources.",
  },
  {
    number: "04.",
    title: "Process",
    description:
      "We design and develop scalable, automated data pipelines — both batch and real-time — optimized for high performance and cost efficiency.",
  },
  {
    number: "05.",
    title: "Present",
    description:
      "We deliver structured insights through interactive dashboards, rich visualizations, and analytics-ready datasets.",
  },
  {
    number: "06.",
    title: "Perfect",
    description:
      "Our team proactively monitors, fine-tunes, and enhances your solution to ensure optimal performance as your data evolves.",
  },
];

export default function ProcessWorkflowSection() {
  return (
    <section className="relative overflow-hidden bg-[#071126] py-24 text-white">
      {/* BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* HEADER */}
        <div className="mx-auto mb-20 max-w-4xl text-center">
          <h2 className="text-4xl font-bold sm:text-4xl lg:text-5xl">
            Our 6-P{" "}
            <span className="text-cyan-400">
              Process
            </span>
          </h2>

          <p className="text-xs leading-6 text-slate-400 sm:text-sm">
            At GK AI core, we adopt a structured, transparent, and
            results-focused approach to ensure every solution delivers
            exceptional performance and reliability.
          </p>
        </div>

        {/* PROCESS GRID */}
        <div className="grid gap-x-16 gap-y-20 md:grid-cols-2 xl:grid-cols-3">
          {processSteps.map((step, index) => (
            <div key={index} className="relative">
              
              {/* BIG NUMBER */}
              <h1
                className="
                  absolute -top-6 left-0
                  text-[70px] font-extrabold
                  leading-none text-cyan-500/20
                  sm:text-[90px]
                "
              >
                {step.number}
              </h1>

              {/* CONTENT */}
              <div className="relative z-10">
  <h3 className="mb-5 pt-6 text-3xl font-bold text-white">
    {step.title}
  </h3>

  <p className="text-xs leading-6 text-slate-400 sm:text-sm">
    {step.description}
  </p>
</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}