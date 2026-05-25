import { createFileRoute } from "@tanstack/react-router";
import { EditBlock } from "@/components/EditBlock";
import { Calendar, ArrowUpRight,MapPin } from "lucide-react";
import newsAiAgents from "@/assets/news-ai-agents.jpg";
import newsLakehouse from "@/assets/news-lakehouse.jpg";
import newsStreaming from "@/assets/news-streaming.jpg";

export const Route = createFileRoute("/news-events")({
  head: () => ({
    meta: [
      { title: "News & Events — GK AI Core" },
      { name: "description", content: "Latest announcements, talks, and community events from GK AI Core." },
    ],
  }),
  component: NewsEvents,
});




const bootcamps= [
  {
    title: "Data Engineering Fundamentals",
    image: "/newsImgs/blog-img1.jpeg",
    description:
      "In modern data infrastructure, two approaches dominate — Batch Processing and Real-Time (Streaming) Processing. Both...",
  },
  {
    title: "Batch vs. Real-Time Data Processing — Which One Do You Need?",
    image: "/newsImgs/blog-img2.jpeg",
    description:
      "In modern data infrastructure, two approaches dominate — Batch Processing and Real-Time (Streaming) Processing. Both...",
  },
  {
    title: "Why Cloud-Native Data Engineering Is the Future",
    image: "/newsImgs/blog-img3.jpeg",
    description:
      "On-premise systems are no longer enough. As data increases rapidly, businesses are moving to cloud-native data engineering to...",
  },
  {
    title: "How AI Is Revolutionizing Data Engineering",
    image: "/newsImgs/blog-img4.jpeg",
    description:
      "AI is redefining the foundation of modern data systems. Beyond powering applications, it is revolutionizing how data is captured,...",
  }
];




function NewsEvents() {
  return (
    <div className="bg-[#071126] text-white">

      {/* HERO */}
      <section className="relative border-b border-border/60 overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/inner-banner-bg.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 py-20 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            News & <span className="text-cyan-400">Events</span>
          </h1>
        </div>
      </section>

      {/* MAIN SECTION */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* RESPONSIVE GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* LEFT CARDS */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">

              {bootcamps.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition"
                >
                  {/* IMAGE */}
                  <div className="p-4">
                    <img
                      src={item.image}
                      className="w-full h-52 sm:h-56 md:h-60 object-cover rounded-xl"
                      alt={item.title}
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="px-5 sm:px-6 pb-6">

                    <h3 className="text-base sm:text-lg font-semibold mt-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-400 mt-3">
                      {item.description}
                    </p>

                    <div className="mt-4 text-cyan-400 cursor-pointer hover:underline text-sm">
                      Learn More →
                    </div>

                  </div>
                </div>
              ))}

            </div>

            {/* RIGHT SIDEBAR */}
            <div className="lg:col-span-1">

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 backdrop-blur-md">

                {/* SEARCH */}
                <div className="flex mb-6">
                  <input
                    placeholder="Search..."
                    className="flex-1 px-3 sm:px-4 py-2 bg-[#111a2e] border border-cyan-400 rounded-l-full text-white outline-none text-sm"
                  />
                  <button className="px-3 sm:px-4 bg-cyan-400 rounded-r-full text-black font-medium text-sm">
                    Search
                  </button>
                </div>

                {/* RECENT POSTS */}
                <h3 className="text-xl sm:text-2xl font-bold mb-6">
                  Recent Posts
                </h3>

                <div className="space-y-4 sm:space-y-5">

                  {[
                    {
                      title: "Data Engineering Fundamentals",
                      date: "Nov 3, 2025",
                      image: "/newsImgs/blog-img1.jpeg",
                    },
                    {
                      title: "Batch vs Real-Time Processing",
                      date: "Oct 10, 2025",
                      image: "/newsImgs/blog-img2.jpeg",
                    },
                    {
                      title: "Cloud-Native Future",
                      date: "Oct 9, 2025",
                      image: "/newsImgs/blog-img3.jpeg",
                    },
                    {
                      title: "AI Revolution in Data Engineering",
                      date: "Oct 9, 2025",
                      image: "/newsImgs/blog-img4.jpeg",
                    }
                  ].map((post, i) => (
                    <div
                      key={i}
                      className="flex gap-3 items-start group cursor-pointer"
                    >
                      <img
                        src={post.image}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover flex-shrink-0 group-hover:scale-105 transition"
                      />

                      <div>
                        <p className="text-sm font-medium text-white group-hover:text-cyan-400">
                          {post.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {post.date}
                        </p>
                      </div>
                    </div>
                  ))}

                </div>

                {/* CATEGORIES */}
                <div className="mt-8">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                    Categories
                  </h3>

                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2 text-white hover:text-cyan-400 transition">
                      <span className="text-cyan-400">●</span> Events
                    </li>
                    <li className="flex items-center gap-2 text-white hover:text-cyan-400 transition">
                      <span className="text-cyan-400">●</span> News
                    </li>
                  </ul>
                </div>

                {/* ARCHIVES */}
                <div className="mt-8">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                    Archives
                  </h3>

                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition">
                      <span className="text-cyan-400">●</span> January 2026
                    </li>
                    <li className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition">
                      <span className="text-cyan-400">●</span> March 2026
                    </li>
                  </ul>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}