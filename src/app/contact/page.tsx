"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { company } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's discuss your project"
          description="Get a free consultancy session with our experts. Tell us about your idea and we'll help you bring it to life."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="font-bold">Phone</h3>
                <a
                  href={company.phoneHref}
                  className="mt-1 text-muted hover:text-primary"
                >
                  {company.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="font-bold">Email</h3>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-1 text-muted hover:text-primary"
                >
                  {company.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-bold">Location</h3>
                <p className="mt-1 text-muted">{company.address}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-light text-primary">
                  <Send size={28} />
                </div>
                <h3 className="mt-4 text-xl font-bold">Message sent!</h3>
                <p className="mt-2 text-muted">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium">
                      First name
                    </label>
                    <input
                      id="firstName"
                      required
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="mb-1.5 block text-sm font-medium">
                      Last name
                    </label>
                    <input
                      id="lastName"
                      required
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                    Work email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
                    Service interested in
                  </label>
                  <select
                    id="service"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  >
                    <option>IT Staff Augmentation</option>
                    <option>AI & LLM Solutions</option>
                    <option>Web App Development</option>
                    <option>Mobile App Development</option>
                    <option>Custom Software Development</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                    Project details
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="w-full resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                  <Send size={16} />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
