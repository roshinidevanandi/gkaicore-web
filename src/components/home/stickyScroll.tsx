import { useEffect, useRef, useState } from "react";

const sections = [
  {
    title: "Cost & Hassle",
    description:
      "Maintaining In-house data infrastructure can be expensive and complex. GK AI core provides fully managed, cloud-native pipelines that grow seamlessly with your needs. With optimized compute resources, serverless deployment, and automated orchestration, our clients achieve up to a 40% reduction in infrastructure costs — with zero setup hassle.",
    image: "/logos/Cost-Hassle.jpeg",
  },
  {
    title: "Speed & Time",
    description:
      "Speed matters in a data-driven world. Our batch and stream processing solutions provide rapid data delivery, whether for real-time analytics or scheduled aggregations. Using tools such as Apache Kafka, Spark, and AWS Glue, we build pipelines optimized for performance, reliability, and low latency, allowing more data to be processed in less time and decisions to be made instantly.",
    image: "/logos/Speed-Time.jpeg",
  },
  {
    title: "AI-Driven Intelligence",
    description:
      "Your data is more than just reports — we help you unlock its full potential. Our AI Data Agents integrate seamlessly with your ecosystem to automate pattern detection, enrich datasets, and deliver predictive insights. Whether it’s anomaly detection or customer insights, we transform your data into a foundation for analytics, AI models, and generative intelligence solutions.",
    image: "/logos/AI-Driven-Intelligence.jpeg",
  },
  {
    title: "Tailor-Made Solutions",
    description:
      "Every business is unique, and so are its data challenges. We design custom data architectures tailored to your operational needs, compliance requirements, and scalability goals — not one-size-fits-all solutions. From SaaS startups to global enterprises, GK AI core molds its solutions around your cloud environment, technology stack, and operational workflows.",
    image: "/logos/Tailor-Made-Solutions.jpeg",
  },
  {
    title: "One-Stop Data + AI Enablement",
    description:
      "We go beyond building pipelines. GK AI core is your full-cycle data engineering and AI partner — guiding you from strategy and implementation to monitoring and optimization. Our team helps you modernize legacy systems, migrate to the cloud, and operationalize AI — all without disrupting your existing ecosystem.",
    image: "/logos/One-Stop-Data-AI-Enablement.jpeg",
  },
];

export default function StickyScrollSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((section, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(index);
          }
        },
        {
          threshold: 0.3,
          rootMargin: "-100px 0px -100px 0px",
        }
      );

      if (section) observer.observe(section);

      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section className="bg-[#071126] text-white py-24">

      {/* SECTION HEADING */}
      <div className="mx-auto mb-24 max-w-4xl px-6 text-center">
        <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
          How We{" "}
          <span className="text-cyan-400">
            Deliver Value
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/60">
          We combine scalable cloud infrastructure, intelligent automation,
          and modern data engineering to help businesses move faster,
          reduce operational costs, and unlock AI-driven growth.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex gap-16">

        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2">
          {sections.map((item, index) => (
            <div
              key={index}
              ref={(el) => {
                sectionRefs.current[index] = el;
              }}
              className="min-h-screen flex flex-col justify-center py-24"
            >

              {/* MOBILE + TABLET IMAGE */}
              <div className="mb-10 lg:hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[260px] sm:h-[380px] object-cover rounded-3xl border border-white/10 shadow-2xl"
                />
              </div>

              <div
                className={`transition-all duration-500 ${
                  activeIndex === index
                    ? "opacity-100 translate-y-0"
                    : "opacity-40 translate-y-10"
                }`}
              >
                <h2 className="mb-8 text-4xl font-bold leading-tight text-white md:text-5xl">
                  {item.title}
                </h2>

                <p className="max-w-xl text-lg leading-9 text-white/60">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT STICKY IMAGE */}
        <div className="hidden lg:block w-1/2">
          <div className="sticky top-24 h-screen flex items-center">
            <div className="relative mx-auto h-[620px] w-[100%] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              {sections.map((item, index) => (
                <img
                  key={index}
                  src={item.image}
                  alt={item.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    activeIndex === index
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}