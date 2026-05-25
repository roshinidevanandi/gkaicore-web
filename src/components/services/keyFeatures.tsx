// File: src/services/KeyFeatures.tsx

import React from "react";

const features = [
  "Automated Data Pipelines",
  "Cloud-Native Architecture",
  "Data Quality Validation",
  "Parallel Processing",
  "Integration Ready",
  "Secure & Compliant",
  "Enterprise Scalability",
  "Real-Time Monitoring",
];

export default function KeyFeatures() {
  return (
    <section className="relative w-full overflow-hidden bg-[#071126] px-4 py-16 sm:px-6 lg:px-12 xl:px-20">
      
      {/* Background Glow Effects */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        
        {/* Heading */}
        <div className="mb-14 text-center">
          <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Key <span className="text-cyan-400 drop-shadow-lg">Features</span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-[#8C9AB8] sm:text-lg">
            Powerful, scalable, and enterprise-ready solutions designed to
            optimize modern data workflows with speed, security, and reliability.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:shadow-[0_0_30px_rgba(6,182,212,0.25)]"
            >
              
              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl" />
              </div>

              {/* Content */}
              <div className="relative z-10 flex items-center gap-4">
                
                {/* Icon */}
                <div className="flex h-11 w-11 min-w-[44px] items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110">
                  <img
                    src="/servicesImgs/check-icon.png"
                    alt="Check Icon"
                    className="h-6 w-6 object-contain"
                  />
                </div>

                {/* Text */}
                <h3 className="text-sm font-semibold leading-6 text-white sm:text-base">
                  {feature}
                </h3>
              </div>

              {/* Bottom Border Animation */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-cyan-400 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}