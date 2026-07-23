import { ArrowRight } from "lucide-react";
import { company, heroTech, stats } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="hero-grid relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 text-sm font-semibold uppercase tracking-wider text-primary">
            Trusted Development Partner for Businesses Worldwide
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Build Scalable{" "}
            <span className="gradient-text">Web, Mobile &amp; AI</span>{" "}
            Solutions for Startups &amp; Enterprises.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {company.name} delivers production-ready software with modern stacks —
            so you ship faster without the hiring bottleneck.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {heroTech.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted sm:text-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" size="lg">
              Book Free Consultation
              <ArrowRight size={18} />
            </Button>
            <Button href="/contact#quote" variant="outline" size="lg">
              Get Free Quote
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
