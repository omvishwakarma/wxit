"use client";

import { useState } from "react";
import {
  Calendar,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { company, contactPage } from "@/data/site";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const primaryOffice = contactPage.offices.find((o) => o.isPrimary);
  const mapOffice = contactPage.offices.find((o) => o.mapEmbedUrl);

  return (
    <>
      <section className="hero-grid border-b border-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {contactPage.title}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {contactPage.subtitle}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            {contactPage.description}
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-surface-muted py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
          {contactPage.highlights.map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-lg font-bold text-foreground">{item.value}</p>
              <p className="mt-1 text-sm text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="quote" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="space-y-8 lg:col-span-2">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Get in touch
                </h2>
                <p className="mt-2 text-muted">
                  WhatsApp, email, or book a call — or send the form and we&apos;ll
                  reply within 24 hours.
                </p>
              </div>

              <div className="space-y-5">
                <a
                  href={company.phoneHref}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/30 hover:bg-primary-light/30"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <p className="mt-0.5 text-muted">{company.phone}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${company.email}`}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/30 hover:bg-primary-light/30"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="mt-0.5 text-muted">{company.email}</p>
                  </div>
                </a>

                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/30 hover:bg-primary-light/30"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366]">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">WhatsApp</p>
                    <p className="mt-0.5 text-muted">Chat with us instantly</p>
                  </div>
                </a>

                <a
                  href={`mailto:${company.email}?subject=Book%20a%20call%20with%20WXIT`}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/30 hover:bg-primary-light/30"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Book a Call</p>
                    <p className="mt-0.5 text-muted">
                      Free consultation — reply within 24 hours
                    </p>
                  </div>
                </a>

                {primaryOffice && (
                  <div className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {primaryOffice.label} — {primaryOffice.city}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">
                        {primaryOffice.address}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Working Hours</p>
                    <p className="mt-0.5 text-muted">24 hours open</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm sm:p-10">
                <h2 className="text-xl font-bold text-foreground">
                  Free project estimation
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Name, email, company, budget, and a short description — we&apos;ll
                  come back with next steps.
                </p>

                {submitted ? (
                  <div className="py-16 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-light text-primary">
                      <Send size={28} />
                    </div>
                    <h3 className="mt-4 text-xl font-bold">Thank you!</h3>
                    <p className="mt-2 text-muted">
                      Your message has been received. We&apos;ll get back to you
                      within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-sm font-medium"
                        >
                          Name <span className="text-primary">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-sm font-medium"
                        >
                          Email <span className="text-primary">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="company"
                          className="mb-1.5 block text-sm font-medium"
                        >
                          Company
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          placeholder="Your company name"
                          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="budget"
                          className="mb-1.5 block text-sm font-medium"
                        >
                          Budget
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select budget range
                          </option>
                          {contactPage.budgets.map((budget) => (
                            <option key={budget} value={budget}>
                              {budget}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-sm font-medium"
                      >
                        Service Interested In
                      </label>
                      <select
                        id="service"
                        name="service"
                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      >
                        {contactPage.formServices.map((service) => (
                          <option key={service}>{service}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium"
                      >
                        Project Description <span className="text-primary">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        placeholder="Tell us about your goals, timeline, and tech preferences..."
                        className="w-full resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full sm:w-auto">
                      Submit
                      <Send size={16} />
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-muted py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-foreground sm:text-3xl">
            Our Offices
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted">
            {company.fullName} — serving clients globally from India and Kuwait.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {contactPage.offices.map((office) => (
              <div
                key={`${office.city}-${office.label}`}
                className={`rounded-2xl border bg-surface p-6 ${
                  office.isPrimary
                    ? "border-primary/30 ring-1 ring-primary/10"
                    : "border-border"
                }`}
              >
                {office.isPrimary && (
                  <span className="mb-3 inline-block rounded-full bg-primary-light px-3 py-0.5 text-xs font-semibold text-primary">
                    Primary
                  </span>
                )}
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {office.label}
                </p>
                <h3 className="mt-1 font-bold text-foreground">{office.city}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {office.address}
                </p>
                <a
                  href={office.phoneHref}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  <Phone size={14} />
                  {office.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {mapOffice?.mapEmbedUrl && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl font-bold text-foreground">
                Find us — {mapOffice.city}
              </h2>
              {mapOffice.mapsUrl && (
                <a
                  href={mapOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Open in Google Maps
                </a>
              )}
            </div>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title={`${company.name} — ${mapOffice.city} office`}
                src={mapOffice.mapEmbedUrl}
                className="h-80 w-full sm:h-96"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="mt-4 text-sm text-muted">{mapOffice.address}</p>
          </div>
        </section>
      )}
    </>
  );
}
