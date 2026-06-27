"use client";

import { useState } from "react";
import {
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
  const mapOffice = contactPage.offices.find((o) => o.mapQuery);

  return (
    <>
      {/* Page hero */}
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

      {/* Quick highlights */}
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

      {/* Form + direct contact */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Left: contact details */}
            <div className="space-y-8 lg:col-span-2">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Get in touch
                </h2>
                <p className="mt-2 text-muted">
                  Reach us by phone, email, or WhatsApp — or fill out the form
                  and our team will get back to you shortly.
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

            {/* Right: form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm sm:p-10">
                <h2 className="text-xl font-bold text-foreground">
                  Send us a message
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Please contact us via the form below for more info.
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
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium"
                      >
                        Your Name <span className="text-primary">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-sm font-medium"
                        >
                          Email Address <span className="text-primary">*</span>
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
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-sm font-medium"
                        >
                          Phone Number <span className="text-primary">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="subject"
                          className="mb-1.5 block text-sm font-medium"
                        >
                          Subject <span className="text-primary">*</span>
                        </label>
                        <input
                          id="subject"
                          name="subject"
                          type="text"
                          required
                          placeholder="Project inquiry"
                          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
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
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium"
                      >
                        Your Message <span className="text-primary">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        placeholder="Tell us about your project, team requirements, or AI use case..."
                        className="w-full resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full sm:w-auto">
                      Submit Message
                      <Send size={16} />
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branch offices */}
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

      {/* Map */}
      {mapOffice?.mapQuery && (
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
                src={`https://maps.google.com/maps?q=${mapOffice.mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                className="h-80 w-full sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-4 text-sm text-muted">{mapOffice.address}</p>
          </div>
        </section>
      )}
    </>
  );
}
