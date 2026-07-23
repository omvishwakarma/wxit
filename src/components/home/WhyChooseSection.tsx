import { whyChoose } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose WXIT"
          title="An established engineering partner — not a freelancer portfolio"
          description="Transparent process, dedicated ownership, and delivery habits built for international clients."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {whyChoose.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <h3 className="font-bold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
