import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle } from "lucide-react";
import { servicesMap } from "@/data/services-content";
import {
  getCaseStudiesByService,
  getProjectsByService,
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
  const service = servicesMap[slug];
  if (!service) return { title: "Service Not Found" };
  return { title: service.title, description: service.description };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesMap[slug];

  if (!service) notFound();

  const relatedProjects = getProjectsByService(slug);
  const relatedCaseStudies = getCaseStudiesByService(slug);

  return (
    <>
      <section className="hero-grid border-b border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Services
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg text-muted">{service.longDescription}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Get Free Consultancy</Button>
              <Button href="/services" variant="outline">
                All Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold">What we deliver</h2>
              <ul className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle size={18} className="shrink-0 text-primary" />
                    <span className="text-muted">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold">Technologies we use</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface-muted px-3 py-1.5 text-sm font-medium text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Our process</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <div
                key={step.step}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="font-bold text-foreground">{step.step}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectsSection
        projects={relatedProjects}
        title="Related Projects"
        description={`Projects delivered using our ${service.title.toLowerCase()} expertise.`}
      />

      <CaseStudiesSection studies={relatedCaseStudies} />

      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold">Industries we serve</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {service.relatedIndustries.map((industry) => (
              <Link
                key={industry.href}
                href={industry.href}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium hover:border-primary/30 hover:text-primary"
              >
                {industry.label}
                <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DetailCTA
        title="Ready to get started?"
        subtitle={`Let's discuss how our ${service.title.toLowerCase()} team can help you ship faster.`}
      />
    </>
  );
}

export function generateStaticParams() {
  return Object.keys(servicesMap).map((slug) => ({ slug }));
}
