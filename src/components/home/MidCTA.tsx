import { ArrowRight } from "lucide-react";
import { conversionTrust } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function MidCTA({
  title = "Need a Development Team?",
  subtitle = "Let's discuss your project — free consultation, clear next steps within 24 hours.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-white px-6 py-10 text-center shadow-sm sm:px-12">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">{subtitle}</p>
          <div className="mt-6">
            <Button href="/contact" size="lg">
              Book Free Consultation
              <ArrowRight size={18} />
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted">
            {conversionTrust.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
