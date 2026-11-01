import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Globe,
  Megaphone,
  Palette,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { homeServices } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  globe: Globe,
  smartphone: Smartphone,
  palette: Palette,
  shopping: ShoppingCart,
  brain: Brain,
  megaphone: Megaphone,
  sparkles: Sparkles,
  users: Users,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="End-to-end software engineering"
          description="From web and mobile to AI and dedicated teams — pick the engagement that fits your roadmap."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {homeServices.map((service) => {
            const Icon = iconMap[service.icon] ?? Globe;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="card-hover group flex flex-col rounded-2xl border border-border bg-surface p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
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
