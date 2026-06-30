"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#checklist", label: "Launch Checklist" },
  { href: "#risk-report", label: "Risk Report" },
  { href: "#production-kit", label: "Production Kit" },
  { href: "#rescue-sprint", label: "Rescue Sprint" },
  { href: "#resources", label: "Resources" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`nav ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="flex min-h-[var(--nav-height)] items-center justify-between gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="relative block h-9 w-9">
              <Image
                src="/logo.png"
                alt="Charcoal Labs logo"
                fill
                sizes="36px"
                className="object-contain"
                priority
              />
            </span>
            <span className="text-base font-black text-[var(--text-primary)] md:text-lg">
              Charcoal Labs
            </span>
          </Link>

          <nav className="hidden items-center gap-3 xl:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <a href="#risk-report" className="btn btn-secondary hidden 2xl:inline-flex">
              Run Audit
            </a>
            <a href="#lead-magnet" className="btn btn-primary">
              Get Checklist
            </a>
          </div>

          <button
            type="button"
            className="btn btn-secondary sm:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <button
            type="button"
            className="btn btn-secondary hidden sm:inline-flex xl:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-expanded={isMobileMenuOpen}
          >
            Menu {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div className="border-t border-[var(--border-soft)] bg-[rgba(7,8,6,0.96)] xl:hidden">
          <nav className="container py-5" aria-label="Mobile primary">
            <div className="grid gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2 py-3 text-base font-semibold text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-5 grid gap-3">
              <a
                href="#lead-magnet"
                className="btn btn-primary w-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get the Free Launch Checklist
              </a>
              <a
                href="#risk-report"
                className="btn btn-secondary w-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Run a Production Readiness Audit
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
