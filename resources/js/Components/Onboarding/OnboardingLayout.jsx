import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Building2, Check, ShieldCheck } from 'lucide-react';

const ROADMAP_STEPS = [
    {
        step: 1,
        code: '01',
        title: 'Create your estate profile',
        description: 'Set the overarching property name and location for your workspace.',
    },
    {
        step: 2,
        code: '02',
        title: 'Define blocks & buildings',
        description: 'Structure physical towers, wings, or terraces inside your estate.',
    },
    {
        step: 3,
        code: '03',
        title: 'Register your first unit',
        description: 'Add a lettable flat, duplex, or suite to unlock your live dashboard.',
    },
];

export default function OnboardingLayout({ title, currentStep, preview, children }) {
    const paddedStep = String(currentStep).padStart(2, '0');

    return (
        <div className="min-h-screen bg-canvas text-ink grid grid-cols-1 lg:grid-cols-12 selection:bg-brass/20 selection:text-ink">
            <Head title={`${title} — EstateSync`} />

            {/* Left Column: Form Workspace */}
            <div className="lg:col-span-7 min-h-screen flex flex-col justify-between px-6 py-6 sm:px-10 lg:px-14">
                {/* Minimal Top Bar (No Theme Toggle) */}
                <header className="w-full flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-anchor text-brass shadow-sm ring-1 ring-brass/25">
                            <Building2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold tracking-tight text-ink">
                            EstateSync
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brass tabular-nums">
                            STEP {paddedStep} / 03
                        </span>
                        <span className="h-3.5 w-px bg-line" aria-hidden="true" />
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="rounded-lg px-1.5 py-1 text-xs font-medium text-ink-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                        >
                            Sign out
                        </Link>
                    </div>
                </header>

                {/* Centered Form Container */}
                <main className="my-auto py-8 sm:py-10 w-full max-w-lg mx-auto">
                    {children}
                </main>

                {/* Quiet One-Line Footer */}
                <footer className="text-center sm:text-left text-xs text-ink-muted">
                    &copy; {new Date().getFullYear()} EstateSync &middot; Workspace Setup
                </footer>
            </div>

            {/* Right Column: Adaptive Editorial Panel */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-0 lg:h-screen">
                <aside className="relative h-full w-full bg-surface-muted/70 text-ink border-l border-line p-8 xl:p-10 flex flex-col justify-between gap-6 overflow-y-auto">
                    {/* Pure-CSS Architectural Grid Texture */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                            backgroundImage:
                                'linear-gradient(to right, rgb(var(--color-ink) / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--color-ink) / 0.04) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                        }}
                    />

                    {/* Live Workspace Preview Card */}
                    <div className="relative w-full max-w-md mx-auto">
                        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                            Live Workspace Preview
                        </p>
                        {preview}
                    </div>

                    {/* 3-Step Architectural Roadmap */}
                    <div className="relative w-full max-w-md mx-auto">
                        <div className="flex items-center justify-between gap-2 mb-4">
                            <h3 className="text-sm font-bold tracking-tight text-ink">
                                What happens next?
                            </h3>
                            <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                                {Math.max(0, currentStep - 1)} / 3 completed
                            </span>
                        </div>

                        <ol className="space-y-3.5">
                            {ROADMAP_STEPS.map((item) => {
                                const isCompleted = item.step < currentStep;
                                const isActive = item.step === currentStep;

                                return (
                                    <li
                                        key={item.code}
                                        className="flex items-start gap-3.5"
                                    >
                                        <span
                                            className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-semibold tabular-nums transition-colors ${
                                                isCompleted
                                                    ? 'bg-signal/10 text-signal border-signal/25'
                                                    : isActive
                                                      ? 'bg-surface border-brass/50 text-brass shadow-sm dark:shadow-none'
                                                      : 'bg-surface border-line text-brass/80'
                                            }`}
                                        >
                                            {isCompleted ? (
                                                <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                                            ) : (
                                                item.code
                                            )}
                                        </span>

                                        <div className="min-w-0 pt-0.5">
                                            <div className="flex items-center gap-2">
                                                <h4
                                                    className={`text-xs font-semibold ${
                                                        isCompleted || isActive
                                                            ? 'text-ink'
                                                            : 'text-ink-muted'
                                                    }`}
                                                >
                                                    {item.title}
                                                </h4>
                                                {isActive && (
                                                    <span className="rounded-full bg-brass/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brass ring-1 ring-inset ring-brass/25">
                                                        In progress
                                                    </span>
                                                )}
                                            </div>
                                            <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                                                {item.description}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>

                    {/* Quiet Isolation Note */}
                    <div className="relative w-full max-w-md mx-auto pt-4 border-t border-line flex items-start gap-2.5 text-xs text-ink-muted">
                        <ShieldCheck
                            className="h-4 w-4 text-brass flex-shrink-0 mt-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                        <p className="leading-relaxed">
                            Your estate workspace is strictly isolated. You can add more blocks, units, and team members at any time.
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
}
