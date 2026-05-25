import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export default function DataIntelligenceCTA() {
  return (
    <section className="relative w-full h-[70vh] overflow-hidden">

      {/* VIDEO BACKGROUND */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/home-banner-video.mp4" type="video/mp4" />
      </video>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* CONTENT */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="text-center max-w-3xl">

          {/* TITLE */}
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
  Transform Your Data Into{" "}
  <span className="text-cyan-400 drop-shadow-lg">
    Actionable Intelligence
  </span>
</h1>

          {/* DESCRIPTION */}
          <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg">
            From chaotic data environments to AI integration and infrastructure
            scaling, GK AI Core transforms complexity into clarity and control.
          </p>

          {/* BUTTON */}
          <div className="mt-6">
            <Link
              to="/contact"
              className="
                inline-flex items-center gap-2
                rounded-full
                border border-white/20
                bg-white/5
                px-7 py-3.5
                text-sm font-medium
                text-white
                backdrop-blur-md
                transition-all duration-300
                hover:border-cyan-400
                hover:text-cyan-300
              "
            >
              Book a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}