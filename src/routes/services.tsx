import { createFileRoute } from "@tanstack/react-router";
import BatchDataPipelines from "@/components/services/batchDataPipelines";
import KeyFeatures from "@/components/services/keyFeatures";
import KeyAdvantages from "@/components/services/keyAdvantages";
import TrustSection from "@/components/home/trust";
import FaqSection from "@/components/aboutsSection/enterpriseFAQSection";
import DataIntelligenceCTA from "@/components/home/DataIntelligenceCTA";
import { useSearch } from "@tanstack/react-router";

export const Route = createFileRoute("/services")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      heading: typeof search.heading === "string"
        ? search.heading
        : "Services",
    };
  },

  head: () => ({
    meta: [
      {
        title: "Services — GK AI Core",
      },
      {
        name: "description",
        content:
          "Six core data engineering and AI capabilities, end to end.",
      },
    ],
  }),

  component: Services,
});

function Services() {

  const search = useSearch({ from: "/services" });

  return (
    <div>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border/60">

        <video
          className="absolute left-0 top-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="/videos/inner-banner-bg.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 py-20 text-center">

          <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">
              {search.heading}
          </h1>

        </div>

      </section>

      <BatchDataPipelines />
      <KeyFeatures />
      <KeyAdvantages />
      <TrustSection />
      <FaqSection />
      <DataIntelligenceCTA />

    </div>
  );
}