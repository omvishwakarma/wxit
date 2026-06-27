import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { caseStudies } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyCard } from "@/components/shared/ContentSections";
import { Button } from "@/components/ui/Button";
import { company } from "@/data/site";

export const metadata: Metadata = {
  title: "Industries",
  description: `${company.fullName} delivers IT solutions across healthcare, education, real estate, gaming, cyber security, and more.`,
};

export default function IndustriesPage() {
  return (
    <>
      <section className="hero-grid border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industries"
            title="Solutions built for your industry"
            description="Deep domain expertise across sectors — we understand your market, your users, and the technology that drives results in your space."
          />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="card-hover group flex flex-col rounded-2xl border border-border bg-surface p-6"
              >
                <span className="text-4xl">{industry.emoji}</span>
                <h2 className="mt-4 text-lg font-bold group-hover:text-primary">
                  {industry.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {industry.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Explore solutions
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-muted py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Case Studies"
            title="Proven results across industries"
            description="See how we've helped clients in healthcare, sports, e-commerce, and more achieve measurable outcomes."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {caseStudies.slice(0, 4).map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Don&apos;t see your industry?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            We work across many sectors. Tell us about your domain and we&apos;ll
            show you relevant projects and case studies.
          </p>
          <div className="mt-8">
            <Button href="/contact">Discuss Your Project</Button>
          </div>
        </div>
      </section>
    </>
  );
}
