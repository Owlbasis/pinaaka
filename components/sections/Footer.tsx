import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "#checklist", label: "Checklist" },
  { href: "#production-kit", label: "Production Kit" },
  { href: "#risk-report", label: "Risk Report" },
  { href: "#rescue-sprint", label: "Rescue Sprint" },
  { href: "#resources", label: "Resources" },
  { href: "#", label: "Privacy" },
  { href: "#", label: "Terms" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-soft)] py-10">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <Link href="/" className="flex w-fit items-center gap-3">
              <span className="relative block h-10 w-10">
                <Image
                  src="/logo.png"
                  alt="Charcoal Labs logo"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </span>
              <span className="text-xl font-black">Charcoal Labs</span>
            </Link>
            <p className="mt-4 font-semibold text-[var(--accent)]">An IIT Alumni Initiative</p>
            <a
              href="mailto:hello@charcoallabs.com"
              className="mt-3 inline-flex text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              hello@charcoallabs.com
            </a>
          </div>

          <nav className="flex max-w-xl flex-wrap gap-x-5 gap-y-3 text-sm text-[var(--text-secondary)]" aria-label="Footer">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-[var(--text-primary)]">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-[var(--border-soft)] pt-6 text-sm text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} Charcoal Labs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
