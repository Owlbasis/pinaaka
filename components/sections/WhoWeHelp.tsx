"use client";

import Link from "next/link";
import { automationPath, mvpPath } from "@/app/site";
import { Building2, Lightbulb } from "lucide-react";

const audiences = [
    {
        icon: Building2,
        title: "Business process automation",
        href: automationPath,
        description: "Turn spreadsheet trackers, chat-based approvals, and repetitive data entry into a workflow your team can run and track.",
        color: "bg-[#F9A8D4]" // Pink
    },
    {
        icon: Lightbulb,
        title: "MVP development for startups",
        href: mvpPath,
        description: "Define a first release around one customer problem, build the essential features, and get it in front of real users.",
        color: "bg-[#6EE7B7]" // Mint
    }
];

export default function WhoWeHelp() {
    return (
        <section id="who-we-help" className="section">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Software development services</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {audiences.map((item) => (
                        <div
                            key={item.href}
                            className={`${item.color} rounded-2xl p-8 transition-all duration-300 hover:scale-[1.02]`}
                        >
                            <div className="w-12 h-12 rounded-xl bg-white/30 backdrop-blur-sm flex items-center justify-center mb-4">
                                <item.icon className="w-6 h-6 text-[var(--text-primary)]" />
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-[var(--text-primary)]">{item.title}</h3>
                            <p className="text-[var(--text-primary)]/80 leading-relaxed">
                                {item.description}
                            </p>
                            <Link href={item.href} className="mt-4 inline-block font-semibold text-[var(--text-primary)] underline">
                                Explore {item.title.toLowerCase()}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
