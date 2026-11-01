import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Layers3,
  Lock,
  Sparkles,
  Workflow,
} from "lucide-react";
import { nexus } from "@/data/nexus";
import { siteUrl } from "@/data/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "NEXUS — AI Automation, CRM & Custom Software",
  description:
    "WXIT NEXUS unifies AI automation, intelligent CRM, and custom software so leads, operations, and delivery live in one system you own.",
  alternates: { canonical: `${siteUrl}/services/ai-automation` },
  openGraph: {
    title: "NEXUS | WXIT",
    description: nexus.subtitle,
    url: `${siteUrl}/services/ai-automation`,
  },
};

const pillarIcons = [Bot, Layers3, Cpu];

export default function NexusPage() {
  return (
    <>
      <section className="hero-grid relative overflow-hidden border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-light px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Sparkles size={14} />
              {nexus.eyebrow}
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              AI Automation.{" "}
              <span className="gradient-text">Intelligent CRM.</span>
              <br />
              Custom Software.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted sm:text-xl">
              {nexus.subtitle}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact?service=NEXUS" size="lg">
                Book a NEXUS demo
                <ArrowRight size={18} />
              </Button>
              <Button href="#pillars" variant="outline" size="lg">
                See how it works
              </Button>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl gap-3 sm:grid-cols-5">
            {nexus.flow.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-border bg-surface p-4 text-center"
              >
                <span className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="font-semibold text-foreground">{step.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-lg leading-relaxed text-muted">{nexus.pitch}</p>
        </div>
      </section>

      <section id="pillars" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Three products. One system.
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Built as a stack, not a pile of tools
            </h2>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {nexus.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index] ?? Bot;
              return (
                <article
                  key={pillar.id}
                  className="card-hover relative overflow-hidden rounded-3xl border border-border bg-surface p-8"
                >
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10" />
                  <div className="relative">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
                      <Icon size={22} />
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-primary">
                      {pillar.title}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold">{pillar.headline}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                    <ul className="mt-6 space-y-2">
                      {pillar.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-muted"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-primary"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface-muted py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Why NEXUS is different
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Not another chatbot bolted onto a CRM
              </h2>
              <p className="mt-4 text-muted">
                We design the automation, the pipeline, and the software as one
                product — then hand you the code.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {nexus.differentiators.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <h3 className="font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Use cases
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Where teams feel it first
            </h2>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {nexus.useCases.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <p className="text-sm font-semibold text-primary">{item.result}</p>
                <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-muted py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Stack
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Production AI + product engineering
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted">
              Models, workflows, and cloud on your terms — with integrations to
              the tools you already run.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {nexus.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="cta-panel relative overflow-hidden rounded-3xl px-8 py-16 text-center sm:px-16">
            <div className="relative">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white animate-pulse-ring">
                <Workflow size={26} />
              </div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Ready to replace the tool pile?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/70">
                Book a working session. We&apos;ll map your lead flow, pick the
                first automations, and show a NEXUS shape for your team.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button href="/contact?service=NEXUS" size="lg">
                  Book free consultation
                  <ArrowRight size={18} />
                </Button>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
                >
                  <Lock size={16} />
                  You own the source code
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
