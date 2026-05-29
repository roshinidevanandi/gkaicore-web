import React from "react";

export default function IndustrySolutions() {
  const industries = [
    {
      title: "IT Service Companies",
      image: "/logos/it-service.png",
    },
    {
      title: "IoT",
      image: "/logos/iot.png",
    },
    {
      title: "Finance",
      image: "/logos/finance.png",
    },
    {
      title: "Media Agencies",
      image: "/logos/media.png",
    },
    {
      title: "SaaS",
      image: "/logos/saas.png",
    },
    {
      title: "Ecommerce",
      image: "/logos/ecommerce.png",
    },
    {
      title: "Ed-Tech",
      image: "/logos/ed-tech.png",
    },
    {
      title: "Health Care",
      image: "/logos/healthcare.png",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#071126] px-4 py-24 text-white sm:px-6 lg:px-10">

      {/* BACKGROUND GLOWS */}
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADING */}
        <div className="text-center">

          <h2 className="text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
            Industry-Specific{" "}
            <span className="text-cyan-400">
              Data Solutions
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base lg:text-lg">
            We understand that every industry faces unique data challenges.
            Our solutions are tailored to deliver scalable and AI-powered results.
          </p>
        </div>

        {/* INDUSTRIES GRID */}
        <div
          className="
            mt-16
            grid
            grid-cols-2
            gap-5

            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
          "
        >

          {industries.map((industry, index) => (
            <div
              key={index}
              className="
                group
                flex flex-col items-center justify-center
                rounded-3xl
                border border-white/10
                bg-white/5
                px-6 py-6

                text-center
                backdrop-blur-xl

                transition-all
                duration-300

                hover:-translate-y-2
                hover:border-cyan-400/40
                hover:bg-white/[0.07]
                hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
              "
            >

              {/* IMAGE */}
              <img
                src={industry.image}
                alt={industry.title}
                className="
                  h-12 w-12 sm:h-14 sm:w-14 object-contain

                  transition-transform
                  duration-300

                  group-hover:scale-110

                  sm:h-20 sm:w-20
                "
              />

              {/* TITLE */}
              <h3
                className="
                  mt-4
                  text-base
                  font-semibold
                  leading-7
                  text-white

                  sm:text-lg
                  lg:text-xl
                "
              >
                {industry.title}
              </h3>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}