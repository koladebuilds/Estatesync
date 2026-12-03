import React from 'react';
import { Link } from '@inertiajs/react';
import { Building2, KeyRound, ShieldCheck, TrendingUp } from 'lucide-react';

export default function AuthBranding({ mode = 'register' }) {
    const isLoginMode = mode === 'login';

    return (
        <aside className="relative h-full w-full bg-surface-muted/70 text-ink border-r border-line flex flex-col justify-between gap-6 p-8 xl:p-10 overflow-hidden">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgb(var(--color-ink) / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--color-ink) / 0.04) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }}
            />

            <div className="relative">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-muted"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-anchor text-brass shadow-sm ring-1 ring-brass/25">
                        <Building2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-display text-lg font-bold tracking-tight text-ink">
                        EstateSync
                    </span>
                </Link>
            </div>

            <div className="relative max-w-md">
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-brass">
                    {isLoginMode ? 'Estate Operations Console' : '14-Day Free Trial'}
                </p>

                <h1 className="mt-2 text-2xl xl:text-[1.95rem] font-extrabold tracking-tight text-ink leading-[1.12]">
                    {isLoginMode
                        ? 'Sign in to your estate workspace.'
                        : 'Run your estates on one clear ledger.'}
                </h1>

                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                    {isLoginMode
                        ? 'Review Naira rent collections, verify visitor gate passes, and oversee maintenance across every block.'
                        : 'Configure estates, onboard tenants, automate Naira rent invoicing, and secure visitor entry in minutes.'}
                </p>

                <div className="mt-5 rounded-2xl bg-surface border border-line shadow-sm dark:shadow-none overflow-hidden">
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-line bg-surface-muted/50">
                        <div className="min-w-0">
                            <p className="text-xs font-semibold text-ink truncate">
                                Lekki Gardens Phase 2
                            </p>
                            <p className="text-[11px] font-mono text-ink-muted tabular-nums">
                                48 Units · 4 Blocks
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/10 px-2.5 py-0.5 text-[11px] font-medium text-signal ring-1 ring-signal/25 flex-shrink-0">
                            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                            Live Sync
                        </span>
                    </div>

                    <div className="grid grid-cols-2 divide-x divide-line">
                        <div className="p-3">
                            <p className="text-[11px] text-ink-muted">Rent Collected</p>
                            <p className="mt-0.5 font-mono text-base xl:text-lg font-semibold text-ink tabular-nums">
                                ₦4,850,000
                            </p>
                            <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-signal tabular-nums">
                                <TrendingUp className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                                +12.4% this mo
                            </p>
                        </div>
                        <div className="p-3">
                            <p className="text-[11px] text-ink-muted">Occupancy</p>
                            <p className="mt-0.5 font-mono text-base xl:text-lg font-semibold text-signal tabular-nums">
                                94.2%
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] text-ink-muted tabular-nums">
                                45 / 48 units
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-4 py-2 border-t border-line bg-surface-muted/40 text-xs">
                        <span className="inline-flex items-center gap-2 min-w-0">
                            <KeyRound className="h-3.5 w-3.5 text-brass flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            <span className="font-mono font-semibold text-ink tabular-nums">
                                #ES-409
                            </span>
                            <span className="font-mono text-[11px] text-ink-muted truncate">
                                Block B · 04
                            </span>
                        </span>
                        <span className="inline-flex items-center rounded-full bg-signal/10 px-2 py-0.5 text-[11px] font-medium text-signal ring-1 ring-signal/25 flex-shrink-0">
                            Verified
                        </span>
                    </div>
                </div>
            </div>

            <div className="relative pt-4 border-t border-line flex items-start gap-2.5 text-xs text-ink-muted max-w-md">
                <ShieldCheck className="h-4 w-4 text-brass flex-shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <p className="leading-relaxed">
                    Multi-estate workspace isolation with role-based permissions, encrypted tenant records, and timestamped gate logs.
                </p>
            </div>
        </aside>
    );
}
