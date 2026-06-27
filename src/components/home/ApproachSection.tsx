import { approach } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ApproachSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="How We Work"
              title="From first call to shipped product"
              description="Whether you're augmenting your team, launching an AI initiative, or building a new product — our engagement model is designed for speed and flexibility."
              align="left"
            />
            <div className="mt-8">
              <Button href="/contact">Start a Conversation</Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {approach.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-surface-muted p-6 card-hover"
              >
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="font-bold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
