import React from "react";
import { ArrowRight } from "lucide-react";
import aboutImg from "@/assets/about-bootcamp.jpeg"

export default function BootcampSection() {
  return (

    <div>

    
        <section className="relative border-b border-border/60 overflow-hidden">

          {/* VIDEO BACKGROUND */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/videos/inner-banner-bg.mp4" type="video/mp4" />
          </video>

          {/* DARK OVERLAY (for readability) */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* CONTENT */}
          <div className="relative z-10 mx-auto max-w-5xl px-6 py-20 text-center">

            <h1 className="text-4xl font-bold md:text-5xl text-cyan-400 drop-shadow-lg">
              Bootcamp
            </h1>

          </div>
        </section>



     <section className="relative overflow-hidden bg-[#071126] py-24 text-white">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-6 px-6 lg:grid-cols-2 lg:px-12">
        
        {/* LEFT IMAGE */}
        <div className="relative flex justify-center">
          <div className="absolute inset-0 rounded-[32px] bg-cyan-500/10 blur-3xl" />

          <img
            src={aboutImg}
            alt="Data Engineering Bootcamp"
            className="
              relative z-10
              w-full max-w-[540px]
              rounded-[32px]
              border border-white/10
              shadow-2xl
            "
          />
        </div>

        {/* RIGHT CONTENT (smaller visual weight than image) */}
        <div className="max-w-lg">
          
          {/* SMALL TITLE */}
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Data Engineering Bootcamp
          </p>

          {/* MAIN TITLE (reduced size for balance) */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-white">
            Equipping Data Professionals for the{" "}
            <span className="text-cyan-400">Next Generation</span>
          </h2>

          {/* DESCRIPTION (smaller + tighter) */}
          <div className="mt-6 space-y-4 text-base leading-7 text-slate-300">
            <p>
              GK AI core’ Data Engineering Bootcamp equips aspiring and working
              professionals with practical, in-demand data skills. Learn to build
              scalable pipelines, manage cloud-native systems, and leverage AI in
              data workflows.
            </p>

            <p>
              Through hands-on projects, live mentorship, and enterprise-grade tools,
              you’ll gain real-world experience to start or grow your data engineering
              career in modern ecosystems.
            </p>
          </div>

          {/* BUTTON */}
          <div className="mt-8">
            <button onClick={() => {
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }}
              className="
                cursor-pointer
                rounded-full
                border border-cyan-400
                px-8
                py-3
                text-sm
                font-semibold
                text-cyan-400
                transition-all
                duration-300
                hover:bg-cyan-400
                hover:text-[#071126]
              "
            >
              Register Now
            </button>
          </div>
        </div>
      </div>
    </section>

    
    </div>
  );
}