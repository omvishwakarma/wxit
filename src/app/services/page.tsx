import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesContent } from "@/data/services-content";
import { caseStudies } from "@/data/projects";
import { navLinks, homeServices, company } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyCard } from "@/components/shared/ContentSections";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description: `${company.fullName} — web, mobile, AI automation & CRM, and a full digital marketing stack: SEO, SEM, social, content, email, branding, and CRO.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero-grid border-b border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title="Your complete digital toolkit"
            description="Product engineering, NEXUS AI automation & CRM, and every digital marketing service — one partner to build, automate, and grow."
          />
          <Link
            href="/services/ai-automation"
            className="card-hover mt-12 block overflow-hidden rounded-3xl border border-primary/30 bg-surface p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Featured — NEXUS
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              AI Automation + Intelligent CRM + Custom Software
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              One system you own. Agents qualify leads, CRM tracks the pipeline,
              and custom software runs delivery — without stitching five SaaS tools.
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Open the NEXUS page
              <ArrowRight size={14} />
            </span>
          </Link>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="card-hover rounded-2xl border border-border bg-surface p-6"
              >
                <h2 className="font-bold text-foreground">{service.title}</h2>
                <p className="mt-2 text-sm text-muted line-clamp-3">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {navLinks.services.groups.map((group) => (
        <section
          key={group.title}
          className={group.title === "IT & AI" ? "bg-surface-muted py-16 sm:py-20" : "py-16 sm:py-20"}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold">
              {group.emoji} {group.title}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => {
                const detail = servicesContent.find(
                  (s) => s.slug === item.href.replace("/services/", "")
                );
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="card-hover group rounded-xl border border-border bg-surface p-5"
                  >
                    <span className="font-semibold group-hover:text-primary">
                      {item.label}
                    </span>
                    {detail && (
                      <p className="mt-2 text-sm text-muted line-clamp-2">
                        {detail.description}
                      </p>
                    )}
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      View details
                      <ArrowRight size={12} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-surface-muted py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Case Studies"
            title="Real outcomes from our services"
            description="From AI copilots to mobile apps and staff augmentation — see the measurable impact we've delivered."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {caseStudies.slice(0, 6).map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Not sure which service fits?</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Book a free consultancy — we&apos;ll map your requirements to the right
            team, technology, and engagement model.
          </p>
          <div className="mt-8">
            <Button href="/contact">Get Free Consultancy</Button>
          </div>
        </div>
      </section>
    </>
  );
}
