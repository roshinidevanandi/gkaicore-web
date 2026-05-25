import React, { useEffect, useRef, useState } from "react";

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
    <div className="text-center" ref={ref}>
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

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[#071126] px-4 py-20 text-white sm:px-6 lg:px-10">

      {/* BACKGROUND GLOW */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl text-center">

        {/* HEADING */}
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Trusted{" "}
          <span className="text-cyan-400">
            Data Solutions,
          </span>{" "}
          Proven by Numbers
        </h2>

        {/* DESCRIPTION */}
        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-400 sm:text-lg">
          Our success is defined by the measurable
          impact we create for our clients.
        </p>

        {/* STATS GRID */}
        <div className="mt-16 grid grid-cols-2 gap-10 lg:grid-cols-4">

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
    </section>
  );
}