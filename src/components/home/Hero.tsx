import { ArrowRight, Sparkles } from "lucide-react";
import { company, stats } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="hero-grid relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-muted shadow-sm">
            <Sparkles size={14} className="text-primary" />
            IT Staff Augmentation · AI & LLM · Development
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
            Your team.{" "}
            <span className="gradient-text">Your AI.</span>{" "}
            Shipped faster.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {company.fullName} helps you scale engineering teams on demand,
            build production-ready AI & LLM solutions, and deliver custom
            software — so you ship faster without the hiring bottleneck.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" size="lg">
              Hire Engineers
              <ArrowRight size={18} />
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Explore AI Solutions
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-5xl">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-lg sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm font-semibold text-muted">
                How we engage with your team
              </p>
              <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary">
                3 core services
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  label: "Staff Augmentation",
                  desc: "Dedicated engineers in your stack",
                  color: "border-orange-200 bg-orange-50",
                  badge: "bg-orange-100 text-orange-700",
                },
                {
                  label: "AI & LLM Solutions",
                  desc: "RAG, agents, model integration",
                  color: "border-violet-200 bg-violet-50",
                  badge: "bg-violet-100 text-violet-700",
                },
                {
                  label: "Development Services",
                  desc: "Web, mobile & custom software",
                  color: "border-blue-200 bg-blue-50",
                  badge: "bg-blue-100 text-blue-700",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`rounded-xl border p-5 ${item.color}`}
                >
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.badge}`}
                  >
                    {item.label}
                  </span>
                  <p className="mt-3 text-sm text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-surface-muted p-4">
              {[
                "React", "Python", "OpenAI", "LangChain", "Flutter",
                "AWS", "RAG", "MCP", "Node.js", "Kubernetes",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
