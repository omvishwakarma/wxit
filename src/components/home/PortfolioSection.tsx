import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCardLink } from "@/components/shared/ContentSections";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects that prove delivery"
            description="Real products across ecommerce, healthcare, sports, and more — with clear problem, solution, and stack."
            align="left"
            className="max-w-xl"
          />
          <div className="flex flex-wrap gap-3">
            <Button href="/portfolio" variant="outline">
              View All Projects
              <ArrowRight size={16} />
            </Button>
            <Button href="/case-studies" variant="ghost">
              Case Studies
            </Button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project) => (
            <ProjectCardLink
              key={project.slug}
              project={project}
              href={`/portfolio#${project.slug}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
