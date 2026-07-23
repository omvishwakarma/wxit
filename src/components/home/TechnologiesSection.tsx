import { technologies } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechnologiesSection() {
  return (
    <section id="technologies" className="border-y border-border bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technologies"
          title="Modern stack. Production-ready delivery."
          description="We build with tools your team already trusts — and that scale with your product."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {technologies.map((tech) => (
            <div
              key={tech}
              className="flex items-center justify-center rounded-xl border border-border bg-surface px-3 py-4 text-center text-sm font-semibold text-foreground"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
