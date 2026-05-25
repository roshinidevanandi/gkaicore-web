import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/lib/services-data";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.service.title} — GK AI Core` },
      { name: "description", content: loaderData.service.short },
      { property: "og:title", content: `${loaderData.service.title} — GK AI Core` },
      { property: "og:description", content: loaderData.service.short },
    ] : [],
  }),
  component: ServiceDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold">Service not found</h1>
      <Link to="/services" className="mt-4 inline-block text-primary">← Back to all services</Link>
    </div>
  ),
});

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div>
      <section className="border-b border-border/60" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2">
          <div className="animate-fade-in">
            <Link to="/services" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4" /> All services
            </Link>
            <h1 className="mt-4 text-4xl font-bold md:text-5xl">{service.title}</h1>
            <p className="mt-5 text-lg text-muted-foreground">{service.long}</p>
            <Link to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-accent)] px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]">
              Talk to an expert <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="animate-scale-in">
            <img src={service.image} alt={service.title} width={800} height={600}
              className="w-full rounded-2xl border border-border/60 shadow-[var(--shadow-glow)]" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-bold">What you get</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {["Architecture & implementation", "Cloud-native by default", "Production observability", "Cost optimization", "Security & compliance", "Ongoing support"].map((b) => (
            <li key={b} className="flex items-start gap-3 rounded-lg border border-border/60 bg-card/40 p-4">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span className="text-sm">{b}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl font-bold">Explore other services</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}
                className="group rounded-xl border border-border/60 bg-card/60 p-5 transition-all hover:border-primary/60">
                <h3 className="font-semibold group-hover:text-primary">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
