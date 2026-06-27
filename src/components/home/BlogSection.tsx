import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { blogPosts } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BlogSection() {
  return (
    <section className="bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Insights"
          title="The Latest Articles"
          description="Stay updated with trends in web development, mobile apps, and digital marketing."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className="card-hover group rounded-2xl border border-border bg-surface p-6"
            >
              <span className="inline-block rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary">
                {post.category}
              </span>
              <h3 className="mt-4 font-bold leading-snug text-foreground group-hover:text-primary">
                {post.title}
              </h3>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted">
                <Calendar size={14} />
                {post.date}
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Read More
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
