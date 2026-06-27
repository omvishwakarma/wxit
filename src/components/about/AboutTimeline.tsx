"use client";

import { useState } from "react";
import { aboutPage } from "@/data/about";

export function AboutTimeline() {
  const [activeYear, setActiveYear] = useState(aboutPage.timeline[0].year);
  const active = aboutPage.timeline.find((t) => t.year === activeYear)!;

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {aboutPage.timeline.map((item) => (
          <button
            key={item.year}
            type="button"
            onClick={() => setActiveYear(item.year)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              activeYear === item.year
                ? "bg-primary text-white shadow-md"
                : "border border-border bg-surface text-muted hover:border-primary/30 hover:text-foreground"
            }`}
          >
            {item.year}
          </button>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-8 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          {active.year}
        </p>
        <h3 className="mt-2 text-2xl font-bold text-foreground">{active.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted">{active.excerpt}</p>
        <p className="mt-4 leading-relaxed text-muted">{active.body}</p>
      </div>
    </div>
  );
}
