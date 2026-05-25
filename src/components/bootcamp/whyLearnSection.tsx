import React from "react";

const features = [
  {
    title: "Real-World Projects",
    image: "/bootcampImg/Real-World-Projects.png",
  },
  {
    title: "Expert Mentors",
    image: "/bootcampImg/Expert-Mentors.png",
  },
  {
    title: "Hands-On Learning",
    image: "/bootcampImg/Hands-On-Learning.png",
  },
  {
    title: "Career Support",
    image: "/bootcampImg/Career-Support.png",
  },
  {
    title: "Flexible Learning",
    image: "/bootcampImg/Flexible-Learning.png",
  },
  {
    title: "Learn. Build. Deploy",
    image: "/bootcampImg/Learn-Build-Deploy.png",
  },
];

export default function WhyLearnSection() {
  return (
    <section className="w-full bg-[#0b1220] text-white py-20 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-center text-3xl md:text-5xl font-bold mb-14">
          Why Learn with{" "}
          <span className="text-cyan-400">GK AI core</span>
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
            key={index}
            className="
                flex items-center gap-4 p-5 rounded-xl
                border border-white/10 bg-white/5
                transition-all duration-300 ease-out
                hover:bg-white/10
                hover:scale-[1.03]
                hover:shadow-lg
                hover:shadow-cyan-500/10
                cursor-pointer
            "
            >
              {/* Image Icon */}
              <img
                src={item.image}
                alt={item.title}
                className="w-10 h-10 object-contain"
              />

              {/* Title */}
              <h3 className="text-lg font-semibold">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}