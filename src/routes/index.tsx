import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/banner-animation.svg";
import HeroSection from "@/components/home/hero";
import TrustSection from "@/components/home/trust";
import Technologies from "@/components/home/technologies";
import Services from "@/components/home/services";
import StickyScrollSection from "@/components/home/stickyScroll";
import DataChallenges from "@/components/home/dataChallenges";
import StatsCTASection from "@/components/home/impactSection";
import IndustrySolutions from "@/components/home/IndustrySolutions";
import NewsAndEvents from "@/components/home/NewsEvents";
import DataIntelligenceCTA from "@/components/home/DataIntelligenceCTA";




export const Route = createFileRoute("/")({
  head: () => ({
    meta: [ 
      {
        title: "GK AI Core — Data Engineering & AI Solutions",
      },
      {
        name: "description",
        content:
          "Cloud-native data pipelines, AI integration, and analytics-ready solutions.",
      },
    ],

    links: [
      {
        rel: "preload",
        as: "image",
        href: heroImg,
        fetchPriority: "high",
      } as any,
    ],
  }),

  component: Index,
});




function Index() {
  return (
    <div>
      <HeroSection/>
      <TrustSection/>
      <Technologies/>
      <Services/>
      <StickyScrollSection/>
      <DataChallenges/>
      <StatsCTASection/>
      <IndustrySolutions/>
      <NewsAndEvents/>
      <DataIntelligenceCTA/>


      {/* ABOUT */}
      {/* <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-[image:var(--gradient-accent)] opacity-15 blur-3xl" />

            <img
              src={aboutImg}
              alt="AI workspace"
              loading="lazy"
              width={1200}
              height={900}
              className="w-full rounded-3xl border border-primary/20"
            />
          </div>

          <div>
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-medium text-primary">
              About us
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Engineering the next era of intelligent data
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-muted-foreground">
              GK AI Core was built by data engineers who got tired of brittle
              pipelines and AI demos that never shipped.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                "Cloud-native by default",
                "Production-grade observability",
                "Cost optimization",
                "Real AI in production",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Sparkles className="h-3 w-3" />
                  </span>

                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section> */}

      {/* WHY US */}
      {/* <section>
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-medium text-primary">
              Why GK AI Core
            </span>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Built for teams who ship
            </h2>
          </div>

          <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
            {REASONS.map(({ icon: Icon, label, body }) => (
              <div
                key={label}
                className="
                rounded-3xl
                border border-border/50
                bg-card/40
                p-7
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-2
                hover:border-primary/40
              "
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[image:var(--gradient-accent)] text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  {label}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* TESTIMONIALS */}
      {/* <section>
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold md:text-5xl">
              Loved by data teams
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              What founders and CTOs say after shipping with us.
            </p>
          </div>

          <div className="mt-16 grid gap-7 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="
                rounded-3xl
                border border-border/50
                bg-card/40
                p-8
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-2
              "
              >
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-current"
                    />
                  ))}
                </div>

                <p className="mt-5 text-sm leading-8 text-foreground/90">
                  "{t.quote}"
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[image:var(--gradient-accent)] text-sm font-semibold text-primary-foreground">
                    {t.name.charAt(0)}
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      {t.name}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA */}
      {/* <section className="relative border-t border-border/60">
        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
          <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />

          <Lock className="mx-auto h-10 w-10 text-primary" />

          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Ready to unlock your data's potential?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-muted-foreground">
            Book a free consultation and we'll map the shortest path to
            production-ready AI systems.
          </p>

          <Link
            to="/contact"
            className="
            mt-10 inline-flex items-center gap-2 rounded-full
            bg-[image:var(--gradient-accent)]
            px-8 py-3.5
            text-sm font-semibold
            text-primary-foreground
            shadow-[var(--shadow-glow)]
            transition-all duration-300
            hover:scale-[1.03]
          "
          >
            Start your project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section> */}
    </div>
  );
}