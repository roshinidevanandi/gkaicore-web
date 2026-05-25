// File Name: MissionSection.jsx

import React from "react";
import { Link } from "@tanstack/react-router"

export default function MissionSection() {
  return (
    <section className="relative overflow-hidden bg-[#071126] py-20 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-2 px-6 lg:grid-cols-2 lg:gap-4 lg:px-12">

        {/* LEFT IMAGE */}
        <div className="relative flex justify-center">
          <div className="absolute inset-0 rounded-[30px] bg-cyan-500/10 blur-3xl" />

          <img
            src="/aboutImgs/mission.jpeg"
            alt="Mission"
            className="
              relative z-10
              h-[420px]
              w-full
              max-w-[500px]
              object-cover
              rounded-[28px]
              border border-white/10
              shadow-2xl

              sm:h-[480px]
              lg:h-[540px]
            "
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="relative z-10 max-w-xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Our Mission
          </p>

          <h2 className="max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
            Enabling Business Innovation Through Intelligent{" "}

            <span className="text-cyan-400">
              Data Infrastructure
            </span>
          </h2>

          <div className="mt-6 space-y-5 text-sm leading-7 text-slate-300 sm:text-base">
            <p>
              Our mission is to provide scalable and intelligent cloud-based
              data solutions that help businesses simplify data, gain insights,
              and make smarter decisions quickly.
            </p>

            <p>
              Our vision is to become a globally trusted partner in intelligent
              data processing, enabling organizations to transform raw data into
              strategic business assets through innovation, automation, and
              AI-driven intelligence.
            </p>
          </div>

          {/* BUTTON */}
          <div className="mt-8">
            <Link
  to="/contact"
  className="
    inline-flex
    rounded-full
    border border-cyan-400
    px-7
    py-3
    text-sm
    font-semibold
    text-cyan-400
    transition-all
    duration-300
    hover:bg-cyan-400
    hover:text-black
    hover:scale-105
  "
>
  Connect Now
</Link>
          </div>
        </div>
      </div>
    </section>
  );
}