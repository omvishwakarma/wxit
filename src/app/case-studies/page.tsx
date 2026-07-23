import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/projects";
import { CaseStudyCard } from "@/components/shared/ContentSections";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Problem → Solution → Development → Result. Real outcomes from WXIT client engagements across web, mobile, and AI.",
  alternates: { canonical: `${siteUrl}/case-studies` },
  openGraph: {
    title: "Case Studies | WXIT",
    description:
      "See how WXIT solves real business problems with measurable results.",
    url: `${siteUrl}/case-studies`,
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Case Studies"
          title="Problem. Solution. Result."
          description="Most companies hide the details. We show the full path — so you know exactly how we work."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-muted">
            Want results like these for your product?
          </p>
          <div className="mt-6">
            <Button href="/contact">
              Book Free Consultation
              <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
