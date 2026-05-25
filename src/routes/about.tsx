import { createFileRoute } from "@tanstack/react-router";
import whoWeAreImg from "@/assets/who-we-are.jpeg"
import { Link } from "@tanstack/react-router"
import StatsSection from "@/components/aboutsSection/statsSection";
import MissionSection from "@/components/aboutsSection/missionSection";
import WhatWeDoSection from "@/components/aboutsSection/dataEngineerSection";
import ProcessWorkflowSection from "@/components/aboutsSection/processWorkFlow";
import FaqSection from "@/components/aboutsSection/enterpriseFAQSection";
import DataIntelligenceCTA from "@/components/home/DataIntelligenceCTA";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — GK AI Core" },
      { name: "description", content: "Who we are, what we believe, and why we build data systems the way we do." },
    ],
  }),
  component: About,
});

const leadershipTeam = [
  {
    name: "Aarav Sharma",
    role: "CEO & Founder",
    bio: "Builds scalable AI systems and leads product vision across all teams.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
  {
    name: "Neha Verma",
    role: "CTO",
    bio: "Oversees engineering, architecture, and AI infrastructure at scale.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  },
  {
    name: "Rohan Mehta",
    role: "Head of AI",
    bio: "Designs intelligent agents and ML systems for real-world impact.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
  },
  {
    name: "Priya Nair",
    role: "Head of Design",
    bio: "Creates intuitive, modern user experiences for AI-powered products.",
    image: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c",
  },
];

function About() {
  return (
    <div>
        <section className="relative border-b border-border/60 overflow-hidden">

          {/* VIDEO BACKGROUND */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/videos/inner-banner-bg.mp4" type="video/mp4" />
          </video>

          {/* DARK OVERLAY (for readability) */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* CONTENT */}
          <div className="relative z-10 mx-auto max-w-5xl px-6 py-20 text-center">

            <h1 className="text-4xl font-bold md:text-5xl text-white">
              About <span className="text-cyan-400 drop-shadow-lg">GK AI Labs</span>
            </h1>

          </div>
        </section>


  <section className="w-full bg-[#0b1220] text-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">

    {/* TOP GRID */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

      {/* LEFT: HEADING */}
      <div className="text-center lg:text-left">
        <span className="inline-block px-4 py-1 text-sm rounded-full border border-cyan-400 text-cyan-300 mb-6">
          WHO WE ARE
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
          Transforming Data Into{" "}
          <span className="text-cyan-400">Smart Business</span> Decisions
        </h1>
      </div>

      {/* RIGHT: PARAGRAPH + BUTTON */}
      <div className="flex flex-col justify-center text-center lg:text-left">
        <p className="text-gray-300/70 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
          We build scalable, cloud-native data solutions that turn complex data into
          actionable intelligence. Through ETL pipelines, real-time processing, and AI
          integration, we help businesses unlock growth and provide reliable technical
          support for enterprise success.
        </p>

        {/* BUTTON BELOW PARAGRAPH */}
        <div className="mt-6">
          <Link
  to="/contact"
  className="inline-block px-8 py-3 text-sm rounded-full border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black transition"
>
  Start Now
</Link>
        </div>
      </div>

    </div>

    {/* IMAGE BELOW */}
 <div className="mt-12 max-w-7xl mx-auto flex justify-center px-4 sm:px-6 lg:px-8">
    <img
      src={whoWeAreImg}
      alt="dashboard preview"
      className="w-full h-[340px] sm:h-[380px] lg:h-[420px] object-cover rounded-xl"
    />
  </div>

  </div>
</section>

    
    <StatsSection/>
    <MissionSection/>
    <WhatWeDoSection/>
    <ProcessWorkflowSection/>
    <FaqSection/>
    <DataIntelligenceCTA/>




    

      {/* <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-[image:var(--gradient-accent)] opacity-15 blur-3xl" />
          <img src={aboutImg} alt="Futuristic workspace" loading="lazy" width={1200} height={900}
            className="w-full rounded-2xl border border-primary/20 glow-ring" />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">Our story</h1>
          <p className="mt-4 text-muted-foreground">
            GK AI Core started with a simple belief: most data projects fail because they stop at the demo. We exist to bridge that gap — turning AI ambition into measurable, production-grade systems.
          </p>
          <p className="mt-4 text-muted-foreground">
            From streaming pipelines processing billions of events to autonomous AI agents running mission-critical workflows, our team has shipped across fintech, healthcare, retail, and SaaS.
          </p>
        </div>
      </section>

      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-20 md:grid-cols-3">
          {[
            { icon: Target, label: "Mission", body: "Make production-grade AI and data accessible to every ambitious team." },
            { icon: Eye, label: "Vision", body: "A world where every decision is powered by trustworthy, real-time data." },
            { icon: Heart, label: "Values", body: "Craft, candor, and customer obsession — in that order, every day." },
          ].map(({ icon: Icon, label, body }) => (
            <div key={label} className="glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[image:var(--gradient-accent)] text-primary-foreground shadow-[var(--shadow-glow)]">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{label}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-4xl font-bold text-center">Leadership</h2>
      <p className="mt-4 text-center text-muted-foreground">
        Meet the people guiding GK AI Core forward.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {leadershipTeam.map((member, index) => (
          <div
            key={index}
            className="rounded-2xl border border-primary/20 p-6 shadow-sm hover:shadow-lg transition"
          >
            <img
              src={member.image}
              alt={member.name}
              className="h-24 w-24 rounded-full object-cover mx-auto"
            />

            <h3 className="mt-4 text-xl font-semibold text-center">
              {member.name}
            </h3>

            <p className="text-center text-sm text-primary">
              {member.role}
            </p>

            <p className="mt-3 text-center text-muted-foreground text-sm">
              {member.bio}
            </p>
          </div>
        ))}
      </div>
    </section> */}
    </div>
  );
}