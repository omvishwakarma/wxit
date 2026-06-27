import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle } from "lucide-react";
import { industriesMap } from "@/data/industries";
import {
  getCaseStudiesByIndustry,
  getProjectsByIndustry,
} from "@/data/projects";
import {
  CaseStudiesSection,
  DetailCTA,
  ProjectsSection,
} from "@/components/shared/ContentSections";
import { Button } from "@/components/ui/Button";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = industriesMap[slug];
  if (!industry) return { title: "Industry Not Found" };
  return {
    title: `${industry.title} Solutions`,
    description: industry.description,
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = industriesMap[slug];

  if (!industry) notFound();

  const relatedProjects = getProjectsByIndustry(slug);
  const relatedCaseStudies = getCaseStudiesByIndustry(slug);

  return (
    <>
      <section className="hero-grid border-b border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-5xl">{industry.emoji}</span>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-primary">
              Industries
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              {industry.title} Solutions
            </h1>
            <p className="mt-4 text-lg text-muted">{industry.longDescription}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Discuss Your Project</Button>
              <Button href="/industries" variant="outline">
                All Industries
              </Button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6">
            {industry.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-surface p-4 text-center"
              >
                <p className="text-2xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-xs text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">What we build for {industry.title}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {industry.solutions.map((solution) => (
              <div
                key={solution.title}
                className="rounded-2xl border border-border bg-surface p-6 card-hover"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle size={20} className="mt-0.5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-bold text-foreground">{solution.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectsSection
        projects={relatedProjects}
        title={`${industry.title} Projects`}
        description={`Projects we've delivered in the ${industry.title.toLowerCase()} space.`}
      />

      <CaseStudiesSection
        studies={relatedCaseStudies}
        title={`${industry.title} Case Studies`}
      />

      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold">Related Services</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {industry.relatedServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium hover:border-primary/30 hover:text-primary"
              >
                {service.label}
                <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DetailCTA
        title="Tell us about your idea, and we'll make it happen."
        subtitle={`Have a project in the ${industry.title.toLowerCase()} space? We'd love to hear about it.`}
      />
    </>
  );
}

export function generateStaticParams() {
  return Object.keys(industriesMap).map((slug) => ({ slug }));
}
