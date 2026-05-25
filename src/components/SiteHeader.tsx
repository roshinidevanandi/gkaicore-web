import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";

import { SERVICES } from "@/lib/services-data";
import { SERVICE_CATEGORIES } from "@/lib/services-categories";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/bootcamp", label: "Bootcamp" },
  { to: "/news-events", label: "News & Events" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState(
    SERVICE_CATEGORIES[0]
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[image:var(--gradient-accent)] font-display text-lg font-bold text-primary-foreground">
            GK
          </div>

          <div className="leading-tight">
            <div className="font-display text-base font-bold">GK</div>
            <div className="-mt-1 text-xs text-primary">AI Core</div>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-1 lg:flex">
          
          {/* HOME */}
          <Link
            to="/"
            className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{
              className:
                "rounded-md px-3 py-2 text-sm text-primary font-medium",
            }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>

          {/* ABOUT */}
          <Link
            to="/about"
            className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{
              className:
                "rounded-md px-3 py-2 text-sm text-primary font-medium",
            }}
          >
            About
          </Link>

          {/* SERVICES DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              to="/services"
              search={{ heading: "Services" }}
              className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{
                className:
                  "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-primary font-medium",
              }}
            >
              Services
              <ChevronDown className="h-3.5 w-3.5" />
            </Link>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full z-50 w-[980px] -translate-x-1/2 pt-6">

                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#071126]/95 shadow-2xl backdrop-blur-xl">

                  <div className="grid grid-cols-12">

                    {/* LEFT SIDEBAR */}
                    <div className="col-span-4 border-r border-white/10 bg-white/[0.02] p-2">

                      <div className="space-y-2">

                        {SERVICE_CATEGORIES.map((category) => (

                          <button
                            key={category.id}
                            onMouseEnter={() => setActiveCategory(category)}
                            className={`flex w-full items-center rounded-xl border px-2 py-2 text-left transition-all duration-300 ${
                              activeCategory.id === category.id
                                ? "border-cyan-400 bg-black text-cyan-400"
                                : "border-white/10 text-gray-300 hover:border-cyan-400 hover:bg-black hover:text-cyan-400"
                            }`}
                          >

                            {/* LEFT CONTENT */}
                            <div className="flex items-center gap-3">

                              <img
                                src={category.image}
                                alt={category.title}
                                className="h-8 w-8 rounded-lg object-cover shrink-0"
                              />

                              <h3 className="text-sm font-medium leading-5">
                                {category.title}
                              </h3>

                            </div>

                            {/* RIGHT ARROW */}
                            <ChevronRight className="ml-auto h-4 w-4 shrink-0" />

                          </button>

                        ))}

                      </div>

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="col-span-8 p-5">

                      {/* HEADING */}
                      <div className="mb-6">

                        {/* <h2 className="text-3xl font-bold text-white">
                          {activeCategory.title}
                        </h2>

                        <p className="mt-2 text-sm text-gray-400">
                          Explore services related to{" "}
                          {activeCategory.title}
                        </p> */}

                      </div>

                      {/* CARDS */}
                      <div className="grid grid-cols-2 gap-3">

                        {activeCategory.services.map((service) => {

                          const matchedService = SERVICES.find(
                            (s) => s.title === service.title
                          );

                          if (!matchedService) return null;

                          return (
                            <Link
  key={matchedService.slug}
  to="/services"
  search={{ heading: service.title }}
  onClick={() => setServicesOpen(false)}
  className="group rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:bg-black"
>
                              {/* IMAGE */}
                              <div className="overflow-hidden rounded-lg">

                                <img
                                  src={service.image}
                                  alt={service.title}
                                  className="h-12 w-12 rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                              </div>

                              {/* TITLE */}
                              <h3 className="mt-4 text-lg font-semibold leading-7 text-white transition-colors duration-300 group-hover:text-cyan-400">
                                {service.title}
                              </h3>

                            </Link>
                          );
                        })}

                      </div>

                    </div>

                  </div>

                </div>

              </div>
            )}
          </div>

          {/* OTHER NAV ITEMS */}
          {NAV.filter((n) => !["/", "/about"].includes(n.to)).map(
            (item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{
                  className:
                    "rounded-md px-3 py-2 text-sm text-primary font-medium",
                }}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* CONTACT BUTTON */}
        <Link
          to="/contact"
          className="hidden rounded-full border border-primary px-5 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground lg:inline-block"
        >
          Connect Us
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-border/60 bg-background lg:hidden">

          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">

            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-muted-foreground"
                activeProps={{
                  className: "py-2 text-sm text-primary font-medium",
                }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}

            {/* MOBILE SERVICES */}
            <div className="mt-2 border-t border-border/40 pt-2">

              <Link
                to="/services"
                search={{ heading: "Services" }}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm font-medium text-foreground"
              >
                Services
              </Link>

              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  to="/services"
                  search={{ heading: s.title }}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 pl-3 text-sm text-muted-foreground"
                >
                  {s.title}
                </Link>
              ))}
            </div>

            {/* MOBILE CONTACT */}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full border border-primary px-5 py-2 text-center text-sm font-medium text-primary"
            >
              Connect Us
            </Link>

          </nav>

        </div>
      )}
    </header>
  );
}