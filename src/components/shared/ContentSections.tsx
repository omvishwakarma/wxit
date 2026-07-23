import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CaseStudy, Project } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

function ProjectImage({
  project,
  className = "h-48 sm:h-56",
}: {
  project: Pick<Project, "title" | "color" | "image">;
  className?: string;
}) {
  if (project.image) {
    return (
      <div className={`relative w-full overflow-hidden bg-surface-muted ${className}`}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover object-top transition-transform duration-300 hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex w-full items-center justify-center bg-gradient-to-br ${project.color} ${className}`}
    >
      <span className="text-4xl font-bold text-white/90">{project.title.charAt(0)}</span>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      id={project.slug}
      className="card-hover overflow-hidden rounded-2xl border border-border bg-surface scroll-mt-24"
    >
      <ProjectImage project={project} />
      <div className="p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          {project.category}
        </p>
        <h3 className="mt-1 font-bold text-foreground">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        {project.problem && (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Client Problem
            </p>
            <p className="mt-1 text-sm text-muted">{project.problem}</p>
          </div>
        )}
        {project.solution && (
          <div className="mt-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Solution
            </p>
            <p className="mt-1 text-sm text-muted">{project.solution}</p>
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.split(", ").map((t) => (
            <span
              key={t}
              className="rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-muted"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
          {project.duration && (
            <span className="text-muted">Duration: {project.duration}</span>
          )}
          {project.liveDemo ? (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              Live Demo
            </a>
          ) : (
            <Link href="/case-studies" className="font-semibold text-primary hover:underline">
              View Case Study
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectCardLink({
  project,
  href = "/portfolio",
}: {
  project: Pick<Project, "title" | "category" | "tech" | "image" | "color">;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className="card-hover group overflow-hidden rounded-2xl border border-border bg-surface"
    >
      <ProjectImage project={project} className="h-44 sm:h-52" />
      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          {project.category}
        </p>
        <h3 className="mt-1 font-bold text-foreground group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted">{project.tech}</p>
      </div>
    </Link>
  );
}

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="card-hover rounded-2xl border border-border bg-surface p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            {study.industry} · {study.service}
          </p>
          <h3 className="mt-2 text-xl font-bold text-foreground">{study.title}</h3>
          <p className="mt-1 text-sm text-muted">Client: {study.client}</p>
        </div>
        <div className="shrink-0 rounded-xl bg-primary-light px-4 py-2 text-center">
          <p className="text-xl font-bold text-primary">{study.metric.value}</p>
          <p className="text-xs text-muted">{study.metric.label}</p>
        </div>
      </div>
      <div className="mt-6 space-y-4">
        <div>
          <p className="text-sm font-semibold text-foreground">Problem</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{study.challenge}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Solution</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{study.solution}</p>
        </div>
        {study.development && (
          <div>
            <p className="text-sm font-semibold text-foreground">Development</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{study.development}</p>
          </div>
        )}
        <div>
          <p className="text-sm font-semibold text-foreground">Result</p>
          <ul className="mt-2 space-y-1">
            {study.results.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        {study.review && (
          <div className="rounded-xl bg-surface-muted p-4">
            <p className="text-sm font-semibold text-foreground">Client Review</p>
            <p className="mt-1 text-sm italic leading-relaxed text-muted">
              &ldquo;{study.review}&rdquo;
            </p>
            {study.reviewer && (
              <p className="mt-2 text-xs font-medium text-primary">{study.reviewer}</p>
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-2 pt-2">
          {study.tech.map((t) => (
            <span
              key={t}
              className="rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection({
  projects,
  title = "Related Projects",
  description = "A selection of projects we've delivered in this space.",
}: {
  projects: Project[];
  title?: string;
  description?: string;
}) {
  if (projects.length === 0) return null;
  return (
    <section className="bg-surface-muted py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={title} description={description} align="left" className="max-w-2xl" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            View all projects
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CaseStudiesSection({
  studies,
  title = "Case Studies",
  description = "Real outcomes from projects we've delivered for clients like yours.",
}: {
  studies: CaseStudy[];
  title?: string;
  description?: string;
}) {
  if (studies.length === 0) return null;
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={title} description={description} align="left" className="max-w-2xl" />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {studies.slice(0, 4).map((s) => (
            <CaseStudyCard key={s.slug} study={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function DetailCTA({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="border-t border-border bg-surface-muted py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">{subtitle}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/contact">Get Free Consultancy</Button>
          <Button href="/portfolio" variant="outline">
            View Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}
