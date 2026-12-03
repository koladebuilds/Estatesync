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
        tone: 'emerald',
    },
    {
        unit: 'Block A · 11',
        tenant: 'Amina Yusuf',
        amount: '₦950,000',
        status: 'Paid',
        tone: 'emerald',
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
            className="relative overflow-hidden border-b border-slate-200/80 bg-[#FAFBFD] pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-24"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(15, 23, 42, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.035) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                    <div className="lg:col-span-6">
                        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                            All-in-One Estate Management Platform
                        </div>

                        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-slate-950 leading-[1.08]">
                            Manage Estates with Clear Rent Ledgers and Gate Control
                        </h1>

                        <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                            Track Naira rent invoices, verify visitor gate passes, and resolve tenant maintenance tickets across every block—built specifically for Nigerian estate and property managers.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                            <Link
                                href={route('register')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                            >
                                Start 14-Day Free Trial
                                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            </Link>
                            <a
                                href="#overview"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-sm hover:border-slate-300 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                            >
                                <LayoutDashboard className="h-4 w-4 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
                                See Live Preview
                            </a>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-600">
                            <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 className="h-4 w-4 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
                                14-day free trial
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Building2 className="h-4 w-4 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
                                Built for Nigerian estates
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <ShieldCheck className="h-4 w-4 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
                                No credit card required
                            </span>
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <div className="rounded-2xl bg-slate-950 border border-slate-800 shadow-lg overflow-hidden text-slate-100">
                            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#0B0F14]">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
                                        <Building2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold text-white truncate">
                                            Lekki Gardens Phase 2
                                        </p>
                                        <p className="text-[11px] text-slate-400 tabular-nums">
                                            48 Units · 4 Blocks
                                        </p>
                                    </div>
                                </div>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-400 ring-1 ring-emerald-500/30 flex-shrink-0">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                                    Gate Active
                                </span>
                            </div>

                            <div className="p-5 space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 sm:col-span-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs text-slate-400">
                                                Rent Collected (This Month)
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 tabular-nums">
                                                <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                                                +12.4%
                                            </span>
                                        </div>
                                        <p className="mt-1.5 text-2xl font-bold tracking-tight text-white tabular-nums">
                                            ₦4,850,000
                                        </p>
                                        <div className="mt-3">
                                            <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                                                <div className="h-full w-[88%] rounded-full bg-emerald-500" />
                                            </div>
                                            <p className="mt-1.5 text-[11px] text-slate-400 tabular-nums">
                                                88.2% of ₦5,500,000 monthly target
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-1 gap-3">
                                        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
                                            <span className="text-xs text-slate-400">Occupancy</span>
                                            <p className="mt-1 text-xl font-bold text-white tabular-nums">
                                                94.2%
                                            </p>
                                            <p className="text-[11px] text-slate-400 tabular-nums">
                                                45 / 48 units
                                            </p>
                                        </div>
                                        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5">
                                            <span className="text-xs text-slate-400">Gate Passes</span>
                                            <div className="mt-1 flex items-center justify-between gap-1">
                                                <p className="text-lg font-bold text-white tabular-nums">
                                                    14
                                                </p>
                                                <KeyRound className="h-4 w-4 text-emerald-400" strokeWidth={1.75} aria-hidden="true" />
                                            </div>
                                            <p className="text-[11px] text-emerald-400 tabular-nums">
                                                #ES-409 Verified
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
                                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
                                        <span className="text-xs font-semibold text-slate-200">
                                            Recent Tenant Payments
                                        </span>
                                        <span className="text-[11px] text-slate-400 tabular-nums">
                                            3 latest entries
                                        </span>
                                    </div>
                                    <div className="divide-y divide-white/10">
                                        {recentPayments.map((payment) => (
                                            <div
                                                key={payment.unit}
                                                className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                                            >
                                                <div className="min-w-0">
                                                    <p className="font-medium text-white truncate">
                                                        {payment.tenant}
                                                    </p>
                                                    <p className="text-[11px] text-slate-400">
                                                        {payment.unit}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3 flex-shrink-0">
                                                    <span className="font-semibold text-slate-100 tabular-nums">
                                                        {payment.amount}
                                                    </span>
                                                    <span
                                                        className={
                                                            payment.tone === 'emerald'
                                                                ? 'inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400 ring-1 ring-emerald-500/30'
                                                                : 'inline-flex items-center rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-400 ring-1 ring-amber-500/30'
                                                        }
                                                    >
                                                        {payment.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2.5 text-xs">
                                    <span className="inline-flex items-center gap-2 text-emerald-300 truncate">
                                        <ShieldCheck className="h-4 w-4 flex-shrink-0 text-emerald-400" strokeWidth={1.75} aria-hidden="true" />
                                        Main Gate Desk: Pass #ES-409 checked in
                                    </span>
                                    <span className="text-[11px] text-emerald-400/80 tabular-nums flex-shrink-0">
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
