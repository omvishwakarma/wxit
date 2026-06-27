import type { Metadata } from "next";
import { company } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Careers",
  description: `Join ${company.fullName}. We're hiring talented developers, designers, and digital marketers.`,
};

const openings = [
  {
    title: "Senior Full-Stack Developer",
    type: "Full-time",
    location: "Remote / India",
  },
  {
    title: "React Native Developer",
    type: "Full-time",
    location: "Remote / India",
  },
  {
    title: "UI/UX Designer",
    type: "Full-time",
    location: "Remote / India",
  },
  {
    title: "Digital Marketing Specialist",
    type: "Full-time",
    location: "Remote / India",
  },
];

export default function CareersPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Careers"
          title="Join our growing team"
          description="We're always looking for passionate people who love building great products. Explore our open positions below."
        />

        <div className="mx-auto mt-16 max-w-3xl space-y-4">
          {openings.map((job) => (
            <div
              key={job.title}
              className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-bold text-foreground">{job.title}</h3>
                <p className="mt-1 text-sm text-muted">
                  {job.type} · {job.location}
                </p>
              </div>
              <Button
                href={`mailto:${company.email}?subject=Application: ${job.title}`}
                size="sm"
              >
                Apply Now
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted">
            Don&apos;t see a fit? Send your resume to{" "}
            <a href={`mailto:${company.email}`} className="text-primary hover:underline">
              {company.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
