"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const testimonial = testimonials[current];

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Clients who trust WXIT to ship"
          description="Teams across the US, UK, and beyond use WXIT to scale engineering and deliver products."
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <div className="flex gap-1 text-primary" aria-label="5 star rating">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>
            <Quote size={32} className="mt-4 text-primary/30" />
            <blockquote className="mt-4 text-xl leading-relaxed text-foreground sm:text-2xl">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-bold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted">{testimonial.role}</p>
                <p className="mt-1 text-sm font-medium text-primary">
                  {testimonial.country}
                </p>
              </div>
              <div className="rounded-xl bg-primary-light px-6 py-3 text-center">
                <p className="text-2xl font-bold text-primary">
                  {testimonial.metric}
                </p>
                <p className="text-xs text-muted">{testimonial.metricLabel}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-border p-2 hover:bg-surface-muted"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? "w-8 bg-primary" : "w-2 bg-border"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="rounded-full border border-border p-2 hover:bg-surface-muted"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
