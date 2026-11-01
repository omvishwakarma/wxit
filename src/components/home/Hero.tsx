import { ArrowRight } from "lucide-react";
import { company, heroTech, stats } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="hero-grid relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 inline-flex items-center rounded-full border border-primary/15 bg-primary-light px-4 py-1.5 text-sm font-semibold text-primary">
            Trusted development partner worldwide
          </p>

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Build scalable{" "}
            <span className="gradient-text">web, mobile &amp; AI</span>{" "}
            solutions for startups &amp; enterprises.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {company.name} ships production software with modern stacks — so you
            grow faster without the hiring bottleneck.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {heroTech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-muted shadow-sm sm:text-sm"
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

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-white/80 px-3 py-5 text-center shadow-sm"
              >
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
