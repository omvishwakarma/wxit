import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { navLinks, services } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web app development, mobile apps, AI solutions, and digital marketing services by Wxit.",
};

export default function ServicesPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Your complete digital toolkit"
          description="Everything you need to build, automate, and scale your business — from web apps to AI-powered solutions."
        />

        {navLinks.services.groups.map((group) => (
          <div key={group.title} className="mt-16">
            <h2 className="text-2xl font-bold">
              {group.emoji} {group.title}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="card-hover group flex items-center justify-between rounded-xl border border-border bg-surface p-5"
                >
                  <span className="font-medium group-hover:text-primary">
                    {item.label}
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary"
                  />
                </Link>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-20 rounded-2xl bg-surface-muted p-8 sm:p-12">
          <h2 className="text-2xl font-bold">Featured Services</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="card-hover rounded-xl border border-border bg-surface p-6"
              >
                <h3 className="font-bold group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
