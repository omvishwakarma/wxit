import Link from "next/link";
import { homepageIndustries } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IndustriesSection() {
  return (
    <section id="industries" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries"
          title="Domain experience across high-growth sectors"
          description="We understand your market, compliance needs, and users — then ship software that fits."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {homepageIndustries.map((industry) => (
            <Link
              key={industry.label}
              href={industry.href}
              className="card-hover group flex flex-col items-center rounded-2xl border border-border bg-surface p-6 text-center"
            >
              <span className="text-3xl" aria-hidden>
                {industry.emoji}
              </span>
              <span className="mt-3 text-sm font-semibold text-foreground group-hover:text-primary">
                {industry.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
