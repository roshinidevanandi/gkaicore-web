import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

type CounterProps = {
  end: number;
  suffix?: string;
  label: string;
};

function Counter({ end, suffix = "", label }: CounterProps) {
  const [count, setCount] = useState(0);
  const [startCount, setStartCount] = useState(false);

  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!startCount) return;

    let start = 0;

    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [startCount, end]);

  return (
    <div
      ref={ref}
      className="text-center"
    >
      <h3 className="text-4xl font-bold text-cyan-400 sm:text-5xl">
        {count}
        {suffix}
      </h3>

      <p className="mt-3 text-sm font-medium tracking-wide text-slate-400 sm:text-base">
        {label}
      </p>
    </div>
  );
}

export default function StatsCTASection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8;
    }
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#071126] px-4 py-20 text-white sm:px-6 lg:px-10">

      {/* BACKGROUND GLOWS */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">

        {/* ================= VIDEO CTA SECTION ================= */}
        <div
          className="
            relative overflow-hidden rounded-[32px]
            border border-cyan-400
            shadow-[0_0_40px_rgba(34,211,238,0.12)]
          "
        >

          {/* VIDEO */}
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="h-[320px] w-full object-cover sm:h-[320px] lg:h-[340px]"
          >
            <source
              src="/videos/cta-bg.mp4"
              type="video/mp4"
            />
          </video>

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/60" />

          {/* CONTENT */}
          <div
            className="
              absolute inset-0 z-10
              flex flex-col items-center justify-center
              px-6 text-center
            "
          >

            <h2 className="max-w-5xl text-2xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Ready to Supercharge{" "}
              <span className="text-cyan-400">
                Your Data?
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Ready to scale with AI-driven innovation?
              Partner with GK AI Core and transform your
              data into real business impact.
            </p>

            <a
              href="/contact"
              className="
                mt-10 inline-flex items-center gap-2
                rounded-full bg-cyan-400
                px-8 py-4
                text-base font-semibold text-black
                transition-all duration-300
                hover:scale-105
                hover:bg-cyan-300
              "
            >
              Connect Us
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* ================= STATS SECTION ================= */}
        <div className="mt-24 text-center">

          <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Trusted{" "}
            <span className="text-cyan-400">
              Data Solutions,
            </span>{" "}
            Proven by Numbers
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base text-slate-400 sm:text-lg">
            Our success is defined by the measurable
            impact we create for our clients.
          </p>

          {/* STATS GRID */}
          <div
            className="
              mt-16 grid grid-cols-2 gap-10
              lg:grid-cols-4
            "
          >

            <Counter
              end={120}
              suffix="+"
              label="Pipelines Deployed"
            />

            <Counter
              end={50}
              suffix="+"
              label="Projects Completed"
            />

            <Counter
              end={10}
              suffix="+"
              label="Certified Experts"
            />

            <Counter
              end={56}
              suffix="k+"
              label="Monthly Active Rows"
            />

          </div>
        </div>
      </div>
    </section>
  );
}