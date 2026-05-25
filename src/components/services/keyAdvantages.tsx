// File: src/services/KeyAdvantages.tsx

import React from "react";
import { Link } from "@tanstack/react-router";

const advantages = [
  {
    title: "Reduce Operational Costs",
    description:
      "Optimize cloud usage and automate manual workloads.",
    image: "/servicesImgs/Reduce-Costs.png",
  },
  {
    title: "Process More in Less Time",
    description:
      "High-performance batch execution for faster insight delivery.",
    image: "/servicesImgs/Process-More-in-Less-Time.png",
  },
  {
    title: "Data You Can Trust",
    description:
      "Clean, validated, and structured datasets ready for analytics.",
    image: "/servicesImgs/Data-You-Can-Trust.png",
  },
  {
    title: "Analytics-Ready Data",
    description:
      "We enrich, validate, and transform raw datasets into high-quality, analytics-ready data — fueling smarter decisions, AI models, and reporting tools.",
    image: "/servicesImgs/Analytics-Ready-Data.png",
  },
  {
    title: "Custom Logic Implementation",
    description:
      "Tailor transformation logic specific to your business KPIs.",
    image: "/servicesImgs/Custom-Logic-Implementation.png",
  },
  {
    title: "Scalable & Future-Ready",
    description:
      "Expand your data capacity without infrastructure changes.",
    image: "/servicesImgs/Scalable-Future-Ready.png",
  },
];

export default function KeyAdvantages() {
  return (
    <section className="w-full bg-[#071126] px-4 py-16 sm:px-6 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-7xl">
        
        {/* HEADING */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            <span className="text-white">Key </span>
            <span className="text-cyan-400">Advantages</span>
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-[#7D8FB3] sm:text-lg">
            Enhance performance, reduce costs, and scale seamlessly with
            enterprise-grade batch data solutions.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, index) => (
            // Replace this inside the map card div

<div
  key={index}
  className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:bg-cyan-500/10"
>
  {/* IMAGE */}
  <div className="mb-6">
    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400 bg-cyan-500/10">
      <img
        src={item.image}
        alt={item.title}
        className="h-12 w-12 object-contain"
      />
    </div>
  </div>

  {/* TITLE */}
  <h3 className="mb-4 text-left text-xl font-semibold text-white">
    {item.title}
  </h3>

  {/* DESCRIPTION */}
  <p className="min-h-[60px] text-left text-sm leading-7 text-[#7D8FB3] sm:text-base">
  {item.description}
</p>
</div>
          ))}
        </div>

        {/* BUTTON */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/contact"
            className="group relative overflow-hidden rounded-full border border-cyan-400 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Get A Quote Now</span>

            <div className="absolute inset-0 -translate-x-full bg-cyan-500 transition-transform duration-500 group-hover:translate-x-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}