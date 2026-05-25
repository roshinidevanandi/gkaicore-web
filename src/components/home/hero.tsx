import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/banner-animation.svg";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">

      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/home-banner-video.mp4" type="video/mp4" />
      </video>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-[#071126]/75" />

      {/* GLOW EFFECTS */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="hero-glow absolute -top-40 -left-40 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl md:h-96 md:w-96" />

        <div
          className="hero-glow absolute -bottom-40 -right-40 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl md:h-96 md:w-96"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-6 px-6 pt-6 pb-24 lg:grid-cols-2 lg:pt-10 lg:pb-32">

        {/* LEFT CONTENT */}
        <div>

          {/* TOP TAG */}
          {/* <span
            className="
              hero-rise inline-block rounded-full
              border border-cyan-400/40
              bg-cyan-400/10
              px-4 py-1.5
              text-xs font-medium
              text-cyan-300
              backdrop-blur-md
            "
            style={{ animationDelay: "0.05s" }}
          >
            Data Engineering · AI · Cloud
          </span> */}

          {/* HEADING */}
          <h1
            className="
              hero-rise mt-6
              text-3xl font-bold leading-tight
              md:text-4xl
              lg:text-5xl
            "
            style={{ animationDelay: "0.15s" }}
          >
            Transforming Data with{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Seamless and Scalable
            </span>{" "}
            Solutions
          </h1>

          {/* DESCRIPTION */}
          <div
            className="hero-rise mt-6"
            style={{ animationDelay: "0.3s" }}
          >
            <p className="max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              We design and build scalable data systems that turn
              complex information into real-time insights.
              From batch processing to streaming pipelines,
              we make your data work smarter for your business.
            </p>
          </div>

          {/* BUTTONS */}
          <div
            className="hero-rise mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: "0.45s" }}
          >

            {/* PRIMARY BUTTON */}
            <Link
              to="/contact"
              className="
                inline-flex items-center gap-2
                rounded-full
                bg-cyan-400
                px-7 py-3.5
                text-sm font-semibold
                text-black
                transition-all duration-300
                hover:scale-105
                hover:bg-cyan-300
              "
            >
              Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>

            {/* SECONDARY BUTTON */}
            <Link
  to="/services"
  search={{ heading: "Services" }}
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
  Explore Services
</Link>
          </div>
        </div>

        {/* RIGHT SIDE BANNER */}
<div
  className="hero-zoom relative flex items-center justify-center lg:scale-110"
  style={{ animationDelay: "0.2s" }}
>

  {/* IMAGE */}
  <img
    src={heroImg}
    alt="Glowing AI data network"
    width={1340}
    height={980}
    fetchPriority="high"
    decoding="async"
    className="
      w-[95%]
      max-w-none
      rounded-3xl
      bg-white/5
      shadow-[0_0_40px_rgba(34,211,238,0.15)]
    "
  />

</div>
      </div>
    </section>
  );
}