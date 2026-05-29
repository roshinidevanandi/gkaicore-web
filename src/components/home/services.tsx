import { SERVICES } from "@/lib/services-data";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export default function Services(){
    return(
        <div>
            {/* SERVICES */}
      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
              Our{" "}
              <span className="text-cyan-400">
                Services
              </span>
            </h2>

            <p className="text-muted-foreground mt-4">
              Turning raw data into AI-powered insights, GK AI core provides complete, cloud-native solutions built to scale fast and drive business results.
            </p>
          </div>

          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="
                group overflow-hidden rounded-3xl
                border border-border/60
                bg-card/60
                transition-all duration-300
                hover:-translate-y-2
                hover:border-primary/50
              "
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-semibold tracking-tight group-hover:text-primary">
                    {s.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {s.short}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-1 text-sm text-primary">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

        </div>
    )
}