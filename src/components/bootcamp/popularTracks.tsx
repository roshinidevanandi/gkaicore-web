import React from "react";

type Bootcamp = {
  title: string;
  image: string;
  mode: string;
  description: string;
  date: string;
  duration: string;
};

const bootcamps: Bootcamp[] = [
  {
    title: "Data Engineering Fundamentals",
    image: "/bootcampImg/Data-Engineering-Fundamentals.jpeg",
    mode: "Online (Live + Project-based)",
    description:
      "Learn to design, build, and manage data pipelines using industry-standard tools such as Apache Airflow, Spark, and SQL. Learn the fundamentals of data modeling, ETL principles, and cloud-based data architecture",
    date: "Oct 13 - Oct 19 2025",
    duration: "1 Week",
  },
  {
    title: "Real-Time Data Processing & Streaming",
    image: "/bootcampImg/Real-Time-Data-Processing-Streaming.jpeg",
    mode: "Online (Live + Hands-on)",
    description:
      "Gain expertise in Kafka, Flink, and Spark Streaming to handle real-time, continuous data flows at scale. Gain the skills to process, consolidate, and visualize actionable real-time insights from massive data streams.",
    date: "Oct 13 - Oct 19 2025",
    duration: "1 Week",
  },
  {
    title: "AI-Powered Data Automation",
    image: "/bootcampImg/AI-Powered-Data-Automation.jpeg",
    mode: "Hybrid (Live + Self-paced)",
    description:
      "Create AI-powered intelligent data agents to automate data analysis, validation, and transformation. Explore integrations with machine learning APIs to generate AI-driven insights.",
    date: "Oct 13 - Oct 19 2025",
    duration: "1 Week",
  },
];

export default function PopularBootcampTracks() {
  return (
    <section className="w-full bg-[#071126] text-white py-20 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          Popular <span className="text-cyan-400">Bootcamp</span> Tracks
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {bootcamps.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md hover:bg-white/10 transition flex flex-col"
            >
              {/* IMAGE */}
              <div className="p-4">
                <div className="w-full h-44 overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300 rounded-xl"
                  />
                </div>
              </div>

              {/* CONTENT */}
              <div className="px-6 pb-6 flex flex-col flex-1">
                {/* MODE */}
                <span className="inline-block mb-3 text-xs text-cyan-400 border border-cyan-400 px-3 py-1 rounded-full w-fit">
                  {item.mode}
                </span>

                {/* TITLE */}
                <h3 className="text-xl font-semibold mb-2">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <div className="text-sm text-gray-300/50 mb-4 flex-1 space-y-2">
  {item.description.split(".").filter(Boolean).map((line, i) => (
    <div key={i} className="flex gap-2 items-start">
      
      {/* GREEN CHECK ICON */}
      <svg
        className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 011.414-1.414L8.5 11.086l6.793-6.793a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>

      {/* TEXT */}
      <span>
        {line.trim()}.
      </span>
    </div>
  ))}
</div>

                {/* FOOTER */}
<div className="my-4 border-t border-b border-white/10 py-3">
  <div className="flex justify-between text-sm text-white">
    <p>{item.date}</p>
    <p>{item.duration}</p>
  </div>
</div>

                {/* BUTTON */}
                <button onClick={() => {
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }}
   className=" cursor-pointer mt-5 w-full border border-cyan-400 text-white hover:bg-cyan-400 hover:text-black transition py-2 rounded-full font-medium">
  Register Now
</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}