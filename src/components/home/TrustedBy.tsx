import { trustedLogos } from "@/data/site";

export function TrustedBy() {
  const logos = [...trustedLogos, ...trustedLogos];

  return (
    <section className="border-y border-border bg-surface py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-muted">
          Trusted by innovative companies worldwide
        </p>
        <div className="relative overflow-hidden">
          <div className="animate-marquee flex w-max gap-16">
            {logos.map((logo, i) => (
              <span
                key={`${logo}-${i}`}
                className="whitespace-nowrap text-xl font-bold text-foreground/20"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
