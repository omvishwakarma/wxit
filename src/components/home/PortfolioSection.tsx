import { ArrowRight } from "lucide-react";
import { portfolio } from "@/data/site";
import { ProjectCardLink } from "@/components/shared/ContentSections";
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
            <ProjectCardLink key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
