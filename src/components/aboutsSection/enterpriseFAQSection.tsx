import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What kind of data do you work with?",
    answer:
      "We manage structured, semi-structured, and unstructured data from diverse sources, including databases, APIs, files, IoT devices, and real-time streaming platforms.",
  },
  {
    question: "Can you work in our cloud environment?",
    answer:
      "Yes. We work with AWS, Azure, Google Cloud, and hybrid infrastructures based on your business requirements.",
  },
  {
    question: "What visualizations or reports can you deliver?",
    answer:
      "We build interactive dashboards, KPI reports, analytics portals, and real-time visualizations tailored to your business goals.",
  },
  {
    question: "Is your service scalable as our data grows?",
    answer:
      "Absolutely. Our solutions are designed with scalability and performance optimization to support growing enterprise workloads.",
  },
  {
    question: "How do we get started?",
    answer:
      "You can get started by contacting our team for a consultation. We analyze your requirements, data environment, and business goals before designing the ideal solution.",
  },
  {
    question:
      "Can you integrate with our existing data warehouse or lake?",
    answer:
      "Yes. We can seamlessly integrate with existing data warehouses, data lakes, cloud platforms, and enterprise systems while maintaining security and performance standards.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="relative overflow-hidden bg-[#071126] py-24 text-white">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-12">
        
        {/* HEADER */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          
          {/* TAG */}
          <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400 px-5 py-2 text-sm font-semibold text-white">
            FAQ
          </div>

          {/* TITLE */}
          <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-5xl">
            Frequently Asked{" "}
            <span className="text-cyan-400">Questions</span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Below are some of the most frequently asked questions from
            businesses considering our solutions.
          </p>
        </div>

        {/* FAQ ITEMS */}
<div className="space-y-5">
  {faqs.map((faq, index) => {
    const isOpen = openIndex === index;

    return (
      <div
        key={index}
        className="
          overflow-hidden rounded-2xl
          border border-white/10
          bg-white/[0.02]
          backdrop-blur-sm
          transition-all duration-300
        "
      >
        {/* QUESTION */}
        <button
          onClick={() => toggleFAQ(index)}
          className="
            flex w-full cursor-pointer items-center justify-between
            gap-6 px-6 py-5 text-left
          "
        >
          <h3 className="text-lg font-semibold text-white sm:text-xl">
            {faq.question}
          </h3>

          <div className="text-white">
            {isOpen ? (
              <Minus size={28} />
            ) : (
              <Plus size={28} />
            )}
          </div>
        </button>

        {/* ANSWER */}
        <div
          className={`
            grid transition-all duration-300 ease-in-out
            ${
              isOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }
          `}
        >
          <div className="overflow-hidden">
            <p className="px-6 pb-6 text-base leading-8 text-slate-400">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    );
  })}
</div>
      </div>
    </section>
  );
}