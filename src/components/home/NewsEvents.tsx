import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export default function NewsAndEvents() {
  const news = [
    {
      title: "Data Engineering Fundamentals",
      description:
        "Modern data systems rely on Batch Processing and Real-Time Streaming. Choosing the right approach impacts cost, speed, and decision-making.",
      image: "/logos/blog-img1.jpeg",
    },
    {
      title: "Batch vs. Real-Time Data Processing — Which One Do You Need?",
      description:
        "Batch and real-time architectures play key roles in modern systems. Selecting the right one improves efficiency, scalability, and performance.",
      image: "/logos/blog-img2.jpeg",
    },
    {
      title: "Why Cloud-Native Data Engineering Is the Future",
      description:
        "Cloud-native data engineering enables scalable, flexible, and resilient systems designed for modern data growth and innovation.",
      image: "/logos/blog-img3.jpeg",
    },
  ];

  return (
    <section className="border-t border-border/60 bg-card/20">
      <div className="mx-auto max-w-7xl px-6 py-24">

        {/* HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
              News & <span className="text-cyan-400">Events</span>
            </h2>

            <p className="text-muted-foreground mt-4">
              Latest insights, trends, and updates from the world of data engineering and AI systems.
            </p>
          </div>

          <Link
            to="/news-events"
            className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>

        </div>

        {/* GRID */}
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((item, index) => (
            <div
              key={index}
              className="
                group overflow-hidden rounded-3xl
                border border-border/60
                bg-card/60
                transition-all duration-300
                hover:-translate-y-2
                hover:border-primary/50
              "
            >
              {/* IMAGE (same style as Services) */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* CONTENT */}
              <div className="p-7">

                <h3 className="text-xl font-semibold tracking-tight text-white group-hover:text-primary">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-5 inline-flex items-center gap-1 text-sm text-primary">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}