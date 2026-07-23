import Link from "next/link";
import { company, footerLinks } from "@/data/site";
import { Logo } from "@/components/layout/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo height={40} />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {company.fullName} — scalable web, mobile &amp; AI solutions for
              startups and enterprises. {company.yearsExperience}+ years of
              delivery worldwide.
            </p>
            <p className="mt-2 text-sm text-muted">{company.address}</p>
            <div className="mt-6 space-y-2 text-sm text-muted">
              <p>
                <span className="font-medium text-foreground">Phone:</span>{" "}
                <a href={company.phoneHref} className="hover:text-primary">
                  {company.phone}
                </a>
              </p>
              <p>
                <span className="font-medium text-foreground">Email:</span>{" "}
                <a href={`mailto:${company.email}`} className="hover:text-primary">
                  {company.email}
                </a>
              </p>
              <p>
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  WhatsApp
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Services
            </h3>
            <ul className="space-y-2">
              {footerLinks.services.map((item) => (
                <li key={item.href + item.label}>
                  <Link href={item.href} className="text-sm text-muted hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Technologies
            </h3>
            <ul className="space-y-2">
              {footerLinks.technologies.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-muted hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Industries
            </h3>
            <ul className="space-y-2">
              {footerLinks.industries.map((item) => (
                <li key={item.href + item.label}>
                  <Link href={item.href} className="text-sm text-muted hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {company.fullName} | All Rights Reserved
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/careers" className="text-sm font-medium text-primary">
              Careers — We&apos;re hiring
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
