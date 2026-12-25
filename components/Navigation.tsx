"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { automationPath, mvpPath, myGlimpsePath, talentFormUrl } from "@/app/site";
import BookingLink from "@/components/BookingLink";

const navLinks = [
    { href: mvpPath, label: "MVP Development" },
    { href: automationPath, label: "Business Automation" },
    { href: myGlimpsePath, label: "Our Work" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/#faq", label: "FAQs" },
];

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`nav ${isScrolled ? "scrolled" : ""}`}>
            <div className="container">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2.5">
                        <div className="relative w-8 h-8">
                            <Image
                                src="/logo.png"
                                alt="Charcoal Labs Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="text-lg font-bold text-[var(--text-primary)] tracking-tight italic">Charcoal Labs</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-sm font-medium"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* CTAs */}
                    <div className="hidden lg:flex items-center gap-3">
                        <a href={talentFormUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors px-3 py-2">
                            For Talent
                        </a>
                        <BookingLink target="_blank" rel="noopener noreferrer" className="btn btn-pink">
                            Book a Call
                        </BookingLink>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden text-[var(--text-primary)] p-1"
                        type="button"
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls={isMobileMenuOpen ? "mobile-navigation" : undefined}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-[var(--bg-primary)] border-b border-[var(--border-soft)] overflow-hidden"
                    >
                        <nav id="mobile-navigation" aria-label="Main navigation" className="px-4 py-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-lg font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] py-2 border-b border-[var(--border-soft)]"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="flex flex-col gap-3 mt-4">
                                <a href={talentFormUrl} target="_blank" rel="noopener noreferrer"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="btn btn-secondary w-full justify-center"
                                >
                                    For Talent
                                </a>
                                <BookingLink target="_blank" rel="noopener noreferrer"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="btn btn-pink w-full justify-center"
                                >
                                    Book a Call
                                </BookingLink>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
