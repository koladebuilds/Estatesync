import React from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';

export default function Cta() {
    return (
        <section className="py-16 sm:py-20 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-3xl bg-anchor border border-brass/25 ring-1 ring-brass/20 px-6 py-12 sm:px-12 sm:py-16 shadow-lg text-anchor-ink">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                            backgroundImage:
                                'linear-gradient(to right, rgb(var(--color-anchor-ink) / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--color-anchor-ink) / 0.05) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                        }}
                    />

                    <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 rounded-full bg-brass/15 px-3 py-1 text-xs font-semibold text-brass ring-1 ring-brass/30">
                                <Building2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                                Built for Estate & Property Teams
                            </div>

                            <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-anchor-ink">
                                Ready to modernize your estate operations?
                            </h2>

                            <p className="mt-3 text-base text-anchor-muted leading-relaxed">
                                Set up your first estate, invite tenants, and start tracking Naira rent payments and gate passes in one place today.
                            </p>

                            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-anchor-muted">
                                <span className="inline-flex items-center gap-1.5">
                                    <CheckCircle2 className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                    14-day free trial
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <CheckCircle2 className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                    No credit card required
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <CheckCircle2 className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                    Setup in under 10 minutes
                                </span>
                            </div>
                        </div>

                        <div className="flex-shrink-0">
                            <Link
                                href={route('register')}
                                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-anchor-ink px-7 py-4 text-sm font-semibold text-anchor shadow-sm hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-anchor"
                            >
                                Start 14-Day Free Trial
                                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
