import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Code2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { homeServices } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  brain: Brain,
  code: Code2,
};

export function ServicesSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Services"
          title="Scale your team. Ship AI. Build products."
          description="Whether you need engineers embedded in your team, production AI systems, or full product development — we deliver all three under one roof."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {homeServices.map((service) => {
            const Icon = iconMap[service.icon] ?? Code2;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="card-hover group flex flex-col rounded-2xl border border-border bg-surface p-8"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
