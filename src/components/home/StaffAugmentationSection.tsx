import { CheckCircle, Clock, Users } from "lucide-react";
import { staffAugmentation } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function StaffAugmentationSection() {
  return (
    <section className="bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="IT Staff Augmentation"
              title="Scale your engineering team in days, not months"
              description="Skip the 3-month hiring cycle. Get pre-vetted developers, AI engineers, and DevOps specialists embedded in your workflow — working as an extension of your team."
              align="left"
            />

            <ul className="mt-8 space-y-3">
              {staffAugmentation.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-muted">
                  <CheckCircle size={18} className="shrink-0 text-primary" />
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href="/contact">
                <Users size={16} />
                Request Talent
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
                Available roles
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {staffAugmentation.roles.map((role) => (
                  <div
                    key={role.title}
                    className="rounded-xl border border-border bg-surface p-4 card-hover"
                  >
                    <p className="font-semibold text-foreground">{role.title}</p>
                    <p className="mt-1 text-xs text-muted">{role.stack}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
                How it works
              </p>
              <div className="space-y-3">
                {staffAugmentation.steps.map((step, i) => (
                  <div
                    key={step.title}
                    className="flex gap-4 rounded-xl border border-border bg-surface p-4"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{step.title}</p>
                      <p className="mt-1 text-sm text-muted">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary-light p-4">
              <Clock size={20} className="shrink-0 text-primary" />
              <p className="text-sm font-medium text-foreground">
                Average time from request to onboarded engineer:{" "}
                <span className="text-primary">48 hours</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
