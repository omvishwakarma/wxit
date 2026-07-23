import { trustBadges } from "@/data/site";

export function TrustSection() {
  return (
    <section className="border-y border-border bg-surface py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-muted">
          Built with trusted platforms
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {trustBadges.map((badge) => (
            <span
              key={badge}
              className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-muted"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
