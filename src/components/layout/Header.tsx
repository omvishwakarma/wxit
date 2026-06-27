"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { company, navLinks } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
            W
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            {company.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <NavDropdown
            label={navLinks.company.label}
            isOpen={activeDropdown === "company"}
            onToggle={() =>
              setActiveDropdown(activeDropdown === "company" ? null : "company")
            }
            onClose={() => setActiveDropdown(null)}
          >
            <div className="grid gap-1 p-2">
              {navLinks.company.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-4 py-3 hover:bg-surface-muted"
                  onClick={() => setActiveDropdown(null)}
                >
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="text-sm text-muted">{item.description}</p>
                </Link>
              ))}
            </div>
          </NavDropdown>

          <NavDropdown
            label={navLinks.industries.label}
            isOpen={activeDropdown === "industries"}
            onToggle={() =>
              setActiveDropdown(
                activeDropdown === "industries" ? null : "industries"
              )
            }
            onClose={() => setActiveDropdown(null)}
          >
            <div className="grid grid-cols-2 gap-1 p-2">
              {navLinks.industries.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-surface-muted"
                  onClick={() => setActiveDropdown(null)}
                >
                  <span>{item.emoji}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </div>
          </NavDropdown>

          <NavDropdown
            label={navLinks.services.label}
            isOpen={activeDropdown === "services"}
            onToggle={() =>
              setActiveDropdown(activeDropdown === "services" ? null : "services")
            }
            onClose={() => setActiveDropdown(null)}
            wide
          >
            <div className="grid grid-cols-2 gap-6 p-4 lg:grid-cols-4">
              {navLinks.services.groups.map((group) => (
                <div key={group.title}>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                    {group.emoji} {group.title}
                  </p>
                  <ul className="space-y-1">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="block rounded-md px-2 py-1.5 text-sm hover:bg-surface-muted hover:text-primary"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </NavDropdown>

          <Link
            href="/portfolio"
            className="rounded-lg px-4 py-2 text-sm font-medium text-foreground hover:bg-surface-muted"
          >
            Portfolio
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="text-sm font-medium text-foreground hover:text-primary"
          >
            Contact
          </Link>
          <Button href="/contact" size="sm">
            Free Consultancy
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 lg:hidden">
          <div className="space-y-4">
            <MobileSection title="Company">
              {navLinks.company.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </MobileSection>
            <MobileSection title="Services">
              {navLinks.services.groups.flatMap((g) => g.items).slice(0, 6).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </MobileSection>
            <Link
              href="/portfolio"
              className="block py-2 font-medium"
              onClick={() => setMobileOpen(false)}
            >
              Portfolio
            </Link>
            <Button href="/contact" className="w-full">
              Free Consultancy
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

function NavDropdown({
  label,
  children,
  isOpen,
  onToggle,
  onClose,
  wide = false,
}: {
  label: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  wide?: boolean;
}) {
  return (
    <div className="relative" onMouseLeave={onClose}>
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
          isOpen ? "bg-surface-muted text-primary" : "text-foreground hover:bg-surface-muted"
        )}
      >
        {label}
        <ChevronDown
          size={16}
          className={cn("transition-transform", isOpen && "rotate-180")}
        />
      </button>
      {isOpen && (
        <div
          className={cn(
            "absolute left-0 top-full z-50 mt-1 rounded-xl border border-border bg-surface shadow-xl",
            wide ? "w-[720px]" : "w-72"
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

function MobileSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
        {title}
      </p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}
