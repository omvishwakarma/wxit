import Image from "next/image";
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
          <div className="animate-marquee flex w-max items-center gap-16">
            {logos.map((logo, i) => (
              <Image
                key={`${logo.src}-${i}`}
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className="h-8 w-auto max-w-[140px] object-contain opacity-30 grayscale"
                unoptimized
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
