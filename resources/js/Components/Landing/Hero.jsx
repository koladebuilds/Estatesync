import React from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Building2,
    CheckCircle2,
    LayoutDashboard,
    ShieldCheck,
    KeyRound,
    TrendingUp,
} from 'lucide-react';

const recentPayments = [
    {
        unit: 'Block B · 04',
        tenant: 'Chinedu Okafor',
        amount: '₦1,200,000',
        status: 'Paid',
        tone: 'signal',
    },
    {
        unit: 'Block A · 11',
        tenant: 'Amina Yusuf',
        amount: '₦950,000',
        status: 'Paid',
        tone: 'signal',
    },
    {
        unit: 'Block C · 02',
        tenant: 'Tunde Bakare',
        amount: '₦850,000',
        status: 'Pending',
        tone: 'amber',
    },
];

export default function Hero() {
    return (
        <section
            id="top"
            className="relative overflow-hidden border-b border-line bg-canvas pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-24"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgb(var(--color-ink) / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--color-ink) / 0.04) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                    <div className="lg:col-span-6">
                        <div className="inline-flex items-center gap-2 rounded-full bg-brass/10 px-3.5 py-1.5 text-xs font-semibold text-brass ring-1 ring-inset ring-brass/30">
                            <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
                            All-in-One Estate Management Platform
                        </div>

                        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-ink leading-[1.08]">
                            Manage Estates with Clear Rent Ledgers and Gate Control
                        </h1>

                        <p className="mt-5 max-w-xl text-base sm:text-lg text-ink-muted leading-relaxed">
                            Track Naira rent invoices, verify visitor gate passes, and resolve tenant maintenance tickets across every block—built specifically for Nigerian estate and property managers.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                            <Link
                                href={route('register')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-brand-ink shadow-sm hover:bg-brand-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                            >
                                Start 14-Day Free Trial
                                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            </Link>
                            <a
                                href="#overview"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-6 py-3.5 text-sm font-semibold text-ink shadow-sm hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                            >
                                <LayoutDashboard className="h-4 w-4 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                                See Live Preview
                            </a>
                        </div>

                        <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-ink-muted">
                            <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                14-day free trial
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Building2 className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                Built for Nigerian estates
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <ShieldCheck className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                No credit card required
                            </span>
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <div className="rounded-2xl bg-surface border border-line shadow-xl shadow-black/[0.06] dark:shadow-none overflow-hidden text-ink">
                            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-line bg-surface-muted/70">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-brass/10 text-brass ring-1 ring-brass/30">
                                        <Building2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold text-ink truncate">
                                            Lekki Gardens Phase 2
                                        </p>
                                        <p className="text-[11px] text-ink-muted tabular-nums">
                                            48 Units · 4 Blocks
                                        </p>
                                    </div>
                                </div>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/10 px-2.5 py-1 text-[11px] font-medium text-signal ring-1 ring-signal/25 flex-shrink-0">
                                    <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                                    Gate Active
                                </span>
                            </div>

                            <div className="p-5 space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <div className="rounded-xl bg-surface-muted/70 border border-line p-3.5 sm:col-span-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs text-ink-muted">
                                                Rent Collected (This Month)
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-signal tabular-nums">
                                                <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                                                +12.4%
                                            </span>
                                        </div>
                                        <p className="mt-1.5 text-2xl font-bold tracking-tight text-ink tabular-nums">
                                            ₦4,850,000
                                        </p>
                                        <div className="mt-3">
                                            <div className="h-1.5 w-full rounded-full bg-line overflow-hidden">
                                                <div className="h-full w-[88%] rounded-full bg-signal" />
                                            </div>
                                            <p className="mt-1.5 text-[11px] text-ink-muted tabular-nums">
                                                88.2% of ₦5,500,000 monthly target
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-1 gap-3">
                                        <div className="rounded-xl bg-surface-muted/70 border border-line p-3.5">
                                            <span className="text-xs text-ink-muted">Occupancy</span>
                                            <p className="mt-1 text-xl font-bold text-signal tabular-nums">
                                                94.2%
                                            </p>
                                            <p className="text-[11px] text-ink-muted tabular-nums">
                                                45 / 48 units
                                            </p>
                                        </div>
                                        <div className="rounded-xl bg-surface-muted/70 border border-line p-3.5">
                                            <span className="text-xs text-ink-muted">Gate Passes</span>
                                            <div className="mt-1 flex items-center justify-between gap-1">
                                                <p className="text-lg font-bold text-ink tabular-nums">
                                                    14
                                                </p>
                                                <KeyRound className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                            </div>
                                            <p className="text-[11px] font-mono text-signal tabular-nums">
                                                #ES-409 Verified
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-xl border border-line bg-surface overflow-hidden">
                                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-line bg-surface-muted/50">
                                        <span className="text-xs font-semibold text-ink">
                                            Recent Tenant Payments
                                        </span>
                                        <span className="text-[11px] text-ink-muted tabular-nums">
                                            3 latest entries
                                        </span>
                                    </div>
                                    <div className="divide-y divide-line">
                                        {recentPayments.map((payment) => (
                                            <div
                                                key={payment.unit}
                                                className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                                            >
                                                <div className="min-w-0">
                                                    <p className="font-medium text-ink truncate">
                                                        {payment.tenant}
                                                    </p>
                                                    <p className="text-[11px] font-mono text-ink-muted">
                                                        {payment.unit}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3 flex-shrink-0">
                                                    <span className="font-semibold text-ink tabular-nums">
                                                        {payment.amount}
                                                    </span>
                                                    <span
                                                        className={
                                                            payment.tone === 'signal'
                                                                ? 'inline-flex items-center rounded-full bg-signal/10 px-2 py-0.5 text-[11px] font-medium text-signal ring-1 ring-signal/25'
                                                                : 'inline-flex items-center rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/25'
                                                        }
                                                    >
                                                        {payment.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-2 rounded-xl bg-signal/10 border border-signal/25 px-3.5 py-2.5 text-xs">
                                    <span className="inline-flex items-center gap-2 text-signal truncate">
                                        <ShieldCheck className="h-4 w-4 flex-shrink-0 text-signal" strokeWidth={1.75} aria-hidden="true" />
                                        <span>
                                            Main Gate Desk: Pass <span className="font-mono font-semibold">#ES-409</span> checked in
                                        </span>
                                    </span>
                                    <span className="text-[11px] font-mono text-signal/80 tabular-nums flex-shrink-0">
                                        10:14 AM
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
