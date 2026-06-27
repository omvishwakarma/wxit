import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolio } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function PortfolioSection() {
  return (
    <section className="bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Portfolio"
            title="Completed Projects"
            description="From e-commerce platforms to sports event management — see how we help businesses transform digitally."
            align="left"
            className="max-w-xl"
          />
          <Button href="/portfolio" variant="outline">
            View All Projects
            <ArrowRight size={16} />
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.map((project) => (
            <Link
              key={project.title}
              href="/portfolio"
              className="card-hover group overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div
                className={`flex h-40 items-center justify-center bg-gradient-to-br ${project.color}`}
              >
                <span className="text-4xl font-bold text-white/90">
                  {project.title.charAt(0)}
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {project.category}
                </p>
                <h3 className="mt-1 font-bold text-foreground group-hover:text-primary">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{project.tech}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
