import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { approach, company, stats } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${company.fullName} — ${company.yearsExperience}+ years of delivering innovative IT solutions.`,
};

export default function AboutPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Us"
          title="Building the future, one project at a time"
          description={`${company.fullName} has been at the forefront of web and mobile development for over ${company.yearsExperience} years. We help businesses of all sizes transform their ideas into powerful digital products.`}
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface p-6 text-center"
            >
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <div id="approach" className="mt-24">
          <SectionHeading
            eyebrow="How We Work"
            title="Our proven approach"
            description="We follow a structured process that ensures quality, transparency, and on-time delivery."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {approach.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-surface-muted p-8"
              >
                <span className="text-sm font-bold text-primary">
                  Step {i + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="team" className="mt-24 text-center">
          <SectionHeading
            eyebrow="Our Team"
            title="Expert developers, designers & strategists"
            description="Our team of 50+ professionals brings together expertise in web, mobile, AI, and digital marketing to deliver exceptional results."
          />
          <div className="mt-8">
            <Button href="/contact">Work With Us</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
