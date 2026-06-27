import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AboutTimeline } from "@/components/about/AboutTimeline";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { aboutPage } from "@/data/about";
import { approach, company } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${company.fullName} — established in 2014, delivering IT staff augmentation, AI solutions, and development services with 90%+ client retention.`,
};

export default function AboutPage() {
  return (
    <>
      {/* Hero banner */}
      <section className="relative flex min-h-[320px] items-end overflow-hidden sm:min-h-[400px]">
        <Image
          src="/images/about/header.jpg"
          alt="About WXIT"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-foreground/20" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 pt-24 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {aboutPage.hero.title}
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-bold text-white sm:text-5xl">
            {aboutPage.hero.subtitle}
          </h1>
        </div>
      </section>

      {/* Sub navigation */}
      <nav className="sticky top-[57px] z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {aboutPage.navAnchors.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Intro */}
      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                {aboutPage.intro.heading}
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                {aboutPage.intro.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/about/10-years.png"
                alt="10 years of WXIT"
                width={660}
                height={497}
                className="mx-auto w-full max-w-md"
              />
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {aboutPage.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-surface p-6 text-center"
              >
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="bg-surface-muted py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Journey"
            title="A decade of growth and innovation"
            description="From our early vision in 2010 to becoming a leading IT solutions company — explore the milestones that shaped WXIT."
          />
          <div className="mt-12">
            <AboutTimeline />
          </div>
        </div>
      </section>

      {/* How we work */}
      <section id="approach" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="Unlock the potential of your business"
            description="We believe in delivering tailored solutions designed to address your unique requirements. We take the time to understand your business and provide personalized services that align with your goals."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {approach.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-surface p-8 card-hover"
              >
                <span className="text-sm font-bold text-primary">Step {i + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission" className="bg-surface-muted py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Our Mission
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {aboutPage.missionVision.mission}
              </p>
            </div>
            <div className="rounded-2xl border border-primary/20 bg-primary-light p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Our Vision
              </p>
              <p className="mt-4 text-lg leading-relaxed text-foreground">
                {aboutPage.missionVision.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Values"
            title="What drives us every day"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {aboutPage.values.map((value, i) => (
              <div
                key={value.title}
                className="flex gap-5 rounded-2xl border border-border bg-surface p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo gallery */}
      <section id="team" className="bg-surface-muted py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Life at WXIT"
            title="Meet the people behind our success"
            description={aboutPage.teamCulture}
          />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {aboutPage.gallery.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border"
              >
                <Image
                  src={src}
                  alt={`WXIT team ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-foreground px-8 py-16 text-center sm:px-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,79,0,0.15),transparent_60%)]" />
            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                {aboutPage.cta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
                {aboutPage.cta.subtitle}
              </p>
              <div className="mt-8">
                <Button href="/contact" size="lg" className="bg-primary hover:bg-primary-hover">
                  {aboutPage.cta.button}
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
