import Link from "next/link";
import { company, footerLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                W
              </div>
              <span className="text-xl font-bold">{company.name}</span>
            </Link>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {company.fullName} — delivering IT staff augmentation, AI
                  solutions, and development services for startups to enterprises
                  for over {company.yearsExperience} years.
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
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Expertise
            </h3>
            <ul className="space-y-2">
              {footerLinks.expertise.slice(0, 6).map((item) => (
                <li key={item}>
                  <span className="text-sm text-muted hover:text-primary cursor-default">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Solutions
            </h3>
            <ul className="space-y-2">
              {footerLinks.solutions.map((item) => (
                <li key={item}>
                  <span className="text-sm text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Company
            </h3>
            <ul className="space-y-2">
              {footerLinks.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted hover:text-primary"
                  >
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
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-muted hover:text-primary">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-muted hover:text-primary">
              Terms
            </Link>
            <Link href="/careers" className="text-sm font-medium text-primary">
              Careers — We&apos;re hiring
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
