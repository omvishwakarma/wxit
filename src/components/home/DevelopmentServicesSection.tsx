import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import { developmentOfferings } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function DevelopmentServicesSection() {
  return (
    <section className="bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Development Services"
            title="Full product engineering, end to end"
            description="From MVPs to enterprise platforms — we build web apps, mobile products, and custom software with modern stacks and agile delivery."
            align="left"
            className="max-w-2xl"
          />
          <Button href="/services" variant="outline">
            All Services
            <ArrowRight size={16} />
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {developmentOfferings.map((offering) => (
            <Link
              key={offering.title}
              href={offering.href}
              className="card-hover group flex items-start gap-5 rounded-2xl border border-border bg-surface p-8"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <Code2 size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary">
                  {offering.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {offering.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {[
            "React", "Next.js", "Node.js", "Python",
            "Flutter", "React Native", "PostgreSQL", "AWS",
          ].map((tech) => (
            <div
              key={tech}
              className="rounded-xl border border-border bg-surface py-3 text-center text-sm font-medium text-muted"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
