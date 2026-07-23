import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-foreground px-8 py-16 text-center sm:px-16 sm:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,79,0,0.15),transparent_60%)]" />
          <div className="relative">
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Need a Development Team?
              <br />
              Let&apos;s Discuss Your Project
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Book a free consultation — we&apos;ll respond within 24 hours with
              clear next steps, timeline, and estimate.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href="/contact"
                size="lg"
                className="bg-primary hover:bg-primary-hover"
              >
                Book Free Consultation
                <ArrowRight size={18} />
              </Button>
              <Button
                href="/portfolio"
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10"
              >
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
