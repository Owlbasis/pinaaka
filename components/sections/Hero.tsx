"use client";

import { ArrowRight } from "lucide-react";

interface HeroProps {
    onBookCall: () => void;
    onApplyTalent: () => void;
}

export default function Hero({ onBookCall, onApplyTalent }: HeroProps) {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32">
            <div className="container relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="mb-8">
                        MVP development and
                        <br />
                        <span className="text-gradient">business process automation</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-12 max-w-2xl mx-auto">
                        Launch a first product customers can use, or replace spreadsheets and manual
                        handoffs with custom software. We help you scope, build, and launch it.
                    </p>

                    <div className="flex flex-col items-center gap-6">
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <button
                                onClick={onBookCall}
                                className="btn btn-primary px-8"
                            >
                                Book a Strategy Call <ArrowRight className="w-5 h-5" />
                            </button>
                            <button
                                onClick={onApplyTalent}
                                className="btn btn-secondary px-8"
                            >
                                Join Talent Network
                            </button>
                        </div>
                        <p className="text-xs text-[var(--text-muted)]">
                            We’ll discuss your project, suggest an approach, and outline next steps.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
