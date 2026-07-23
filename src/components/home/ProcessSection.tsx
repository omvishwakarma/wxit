import { process } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessSection() {
  return (
    <section id="process" className="border-y border-border bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Process"
          title="From discovery to long-term support"
          description="A clear path from first conversation to production — with weekly visibility at every step."
        />

        <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {process.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-border bg-surface p-5"
            >
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
