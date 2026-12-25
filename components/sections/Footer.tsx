import Link from "next/link";
import Image from "next/image";
import { automationPath, mvpPath, myGlimpsePath } from "@/app/site";

export default function Footer() {
    return (
        <footer className="bg-[#A7D7C5] py-12">
            <div className="container">
                <div className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Logo & Description */}
                    <div className="flex flex-col items-start gap-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="relative w-10 h-10">
                                <Image
                                    src="/logo.png"
                                    alt="Charcoal Labs Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-2xl font-black text-[var(--text-primary)] italic">Charcoal Labs</span>
                        </Link>
                        <span className="text-sm font-medium text-[var(--text-primary)]/80">
                            An IIT Alumni Initiative
                        </span>
                    </div>

                    <nav className="flex flex-col gap-2" aria-label="Services and work">
                        <h2 className="mb-2 text-sm font-bold uppercase tracking-wider">Services and work</h2>
                        <Link href={mvpPath} className="underline">MVP development</Link>
                        <Link href={automationPath} className="underline">Business process automation</Link>
                        <Link href={myGlimpsePath} className="underline">MyGlimpse case study</Link>
                    </nav>

                    {/* Connect Links */}
                    <div className="flex flex-col gap-2">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-primary)] mb-2">Connect</h4>
                        <a
                            href="mailto:hello@charcoallabs.com"
                            className="text-[var(--text-primary)] font-semibold hover:opacity-80 transition-opacity"
                        >
                            hello@charcoallabs.com
                        </a>
                    </div>

                    {/* Follow Links */}
                    <div className="flex flex-col gap-3">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-primary)] mb-2">Follow</h4>
                        <div className="flex items-center gap-4">
                            <a href="https://www.linkedin.com/in/charcoal-labs-a085663a1/" className="text-[var(--text-primary)] hover:opacity-70 transition-opacity" aria-label="LinkedIn">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a href="https://x.com/CharcoalLabs" className="text-[var(--text-primary)] hover:opacity-70 transition-opacity" aria-label="X (formerly Twitter)">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-[var(--text-primary)]/20 text-sm text-[var(--text-primary)]">
                    <p>© {new Date().getFullYear()} Charcoal Labs. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
