import React from "react";

export default function Technologies() {
  const TECHNOLOGIES = [
    { name: "AWS", logo: "/logos/aws.png" },
    { name: "Kafka", logo: "/logos/kafka.png" },
    { name: "Spark", logo: "/logos/spark-white.png" },
    { name: "Datadog", logo: "/logos/data-dog.png" },
    { name: "Power BI", logo: "/logos/Power-BI.png" },
    { name: "Python", logo: "/logos/python.png" },

    { name: "Airflow", logo: "/logos/airflow.png" },
    { name: "Databricks", logo: "/logos/databricks.png" },
    { name: "Scala", logo: "/logos/scala.png" },
    { name: "Iceberg", logo: "/logos/iceberg.png" },
    { name: "Docker", logo: "/logos/docker.png" },
    { name: "Kubernetes", logo: "/logos/kubernetes.png" },

    { name: "Jenkins", logo: "/logos/jenkins.png" },
    { name: "Flink", logo: "/logos/flink.png" },
    { name: "GCP", logo: "/logos/gcp.png" },
    { name: "Azure", logo: "/logos/Microsoft-Azure-scaled.png" },
    { name: "Elastic", logo: "/logos/elastic.png" },
    { name: "CrewAI", logo: "/logos/crewai.png" },

    { name: "LangChain", logo: "/logos/langchain.png" },
    { name: "n8n", logo: "/logos/n8n.png" },
  ];

  return (
    <div>
      {/* TECHNOLOGIES */}
      <section className="relative overflow-hidden py-24">
        {/* BACKGROUND */}
        <div className="absolute inset-0 -z-10 bg-[#071126]" />
        <div className="absolute left-0 top-0 -z-10 h-full w-[30%] bg-purple-700/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-6">

          {/* HEADING */}
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
              Leveraging the Best Technologies to
              <br />
              <span className="text-cyan-400">
                Deliver Exceptional Solutions
              </span>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-400">
              Our expertise spans modern cloud platforms and tools, enabling
              reliable, cost-efficient, and scalable data solutions.
            </p>
          </div>

          {/* GRID (FIXED) */}
          <div className="mt-20 flex flex-wrap justify-center gap-5">

            {TECHNOLOGIES.map((tech) => (
              <div
                key={tech.name}
                className="
                  group
                  flex
                  h-24
                  w-[140px]
                  items-center
                  justify-center
                  rounded-3xl
                  border border-white/10
                  bg-[#081225]
                  p-6
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-cyan-400/40
                  hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]
                "
              >
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="
                    max-h-16
                    w-auto
                    object-contain
                    opacity-90
                    transition-all
                    duration-300
                    group-hover:scale-105
                    group-hover:opacity-100
                  "
                />
              </div>
            ))}

          </div>

        </div>
      </section>
    </div>
  );
}