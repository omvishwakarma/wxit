import Link from "next/link";
import { ArrowRight, Bot, Sparkles } from "lucide-react";
import { aiCapabilities } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function AILLMSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-5">
          <div className="lg:col-span-2 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="AI & LLM Solutions"
              title="Production AI that drives real outcomes"
              description="From LLM integrations to autonomous agents — we build AI systems that are secure, governed, and ready for production."
              align="left"
            />
            <div className="mt-8 space-y-4">
              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                    <Bot size={20} />
                  </div>
                  <div>
                    <p className="font-semibold">AI Agents & Copilots</p>
                    <p className="text-sm text-muted">Autonomous workflows, 24/7</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-700">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <p className="font-semibold">LLM Integration</p>
                    <p className="text-sm text-muted">GPT-4, Claude, Gemini & more</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <Button href="/services/ai">
                Explore AI Services
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {aiCapabilities.map((cap) => (
              <div
                key={cap.title}
                className="card-hover rounded-2xl border border-border bg-surface p-6"
              >
                <h3 className="font-bold text-foreground">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {cap.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-border bg-foreground p-8 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                AI use cases we build
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {[
                  "Customer support bots",
                  "Document Q&A (RAG)",
                  "Sales lead scoring",
                  "Code review copilots",
                  "Internal knowledge search",
                  "Workflow automation",
                ].map((useCase) => (
                  <span
                    key={useCase}
                    className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/80"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              Discuss Your AI Project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
