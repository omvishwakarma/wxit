import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/shared/ContentSections";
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

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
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
