import Link from "next/link";
import { navLinks } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IndustriesSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries"
          title="Built for every sector, from startups to enterprise"
          description="We bring deep domain expertise across industries, delivering solutions that understand your market and your users."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {navLinks.industries.items.map((industry) => (
            <Link
              key={industry.href}
              href={industry.href}
              className="card-hover group flex flex-col items-center rounded-2xl border border-border bg-surface p-6 text-center"
            >
              <span className="text-3xl">{industry.emoji}</span>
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
