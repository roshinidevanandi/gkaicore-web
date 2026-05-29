import React from "react";
import googleReview from "@/assets/Google-Review-scaled (2).png";
import gartner from "@/assets/Gartner (1).png";
import gLogo from "@/assets/g2-logo.png";
import trustRadius from "@/assets/trustRadius.png";

export default function TrustSection(){

    const trustLogos = [
  {
    name: "Google Reviews",
    logo: googleReview,
  },
  {
    name: "TrustRadius",
    logo: trustRadius,
  },
  {
    name: "Gartner",
    logo: gartner,
  },
  {
    name: "G2",
    logo: gLogo,
  },
];

    return(
        <div>
            {/* TRUST SECTION */}
            <section className="relative overflow-hidden border-y border-border/60 bg-[#071126]">

  {/* BACKGROUND GLOW */}
  <div className="absolute left-0 top-0 h-full w-1/3 bg-purple-700/10 blur-3xl" />

  <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">

    {/* LEFT SIDE — LOGOS */}
    <div className="relative">

      {/* GRID LINES */}
      <div className="grid grid-cols-2">

        {trustLogos.map((item, index) => (
          <div
            key={item.name}
            className={`
              flex items-center justify-center p-10
              border-border/20
              ${index % 2 === 0 ? "border-r" : ""}
              ${index < 2 ? "border-b" : ""}
            `}
          >
            <img
              src={item.logo}
              alt={item.name}
              className="
                h-14
                w-auto
                object-contain
                opacity-80
                transition-all
                duration-300
                hover:scale-105
                hover:opacity-100
              "
            />
          </div>
        ))}

      </div>
    </div>

    {/* RIGHT SIDE — CONTENT */}
    <div className="text-center lg:text-left">

      <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
        Recognized on
      </p>

      <h2 className="mt-6 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
        Empowering{" "}
        <span className="text-cyan-400">
          Innovators
        </span>
        <br />
        Across Every Industries
      </h2>

      <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
        Serving IT, finance, SaaS, and media sectors, GK AI Core powers
        data-driven transformations that save costs, deliver faster insights,
        and enable seamless cloud scalability.
      </p>

    </div>

  </div>
</section>
        </div>
    )
}