import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { portfolio } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore our completed projects in web development, mobile apps, and e-commerce.",
};

export default function PortfolioPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Projects we're proud of"
          description="A selection of our recent work across web development, mobile apps, and digital platforms."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {portfolio.map((project) => (
            <div
              key={project.title}
              className="card-hover overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div
                className={`flex h-56 items-center justify-center bg-gradient-to-br ${project.color}`}
              >
                <span className="text-6xl font-bold text-white/90">
                  {project.title.charAt(0)}
                </span>
              </div>
              <div className="p-8">
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {project.category}
                </p>
                <h3 className="mt-2 text-2xl font-bold">{project.title}</h3>
                <p className="mt-2 text-muted">Technology: {project.tech}</p>
                <p className="mt-4 leading-relaxed text-muted">
                  A fully custom solution built with modern technologies,
                  delivering exceptional user experience and performance.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-muted">
            Have a project in mind? Let&apos;s build something great together.
          </p>
          <div className="mt-6">
            <Button href="/contact">
              Start Your Project
              <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
