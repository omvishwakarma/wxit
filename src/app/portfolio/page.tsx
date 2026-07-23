import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/shared/ContentSections";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore WXIT projects — screenshots, client problems, solutions, technologies, and outcomes across web, mobile, and AI.",
  alternates: { canonical: `${siteUrl}/portfolio` },
  openGraph: {
    title: "Portfolio | WXIT",
    description:
      "Real products delivered for startups and enterprises worldwide.",
    url: `${siteUrl}/portfolio`,
  },
};

export default function PortfolioPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Projects we're proud of"
          description="Every project includes the problem, solution, stack, and duration — so you can evaluate fit quickly."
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
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact">
              Start Your Project
              <ArrowRight size={16} />
            </Button>
            <Button href="/case-studies" variant="outline">
              Read Case Studies
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
