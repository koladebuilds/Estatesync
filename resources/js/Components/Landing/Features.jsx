import React from 'react';
import {
    Activity,
    BarChart3,
    CreditCard,
    KeyRound,
    ShieldCheck,
    Users,
    Wrench,
} from 'lucide-react';

const sampleInvoices = [
    {
        code: 'INV-2041',
        unit: 'Block A · 03',
        amount: '₦1,450,000',
        status: 'Paid',
        badgeClass: 'bg-signal/10 text-signal ring-1 ring-inset ring-signal/25',
    },
    {
        code: 'INV-2042',
        unit: 'Block B · 09',
        amount: '₦950,000',
        status: 'Paid',
        badgeClass: 'bg-signal/10 text-signal ring-1 ring-inset ring-signal/25',
    },
    {
        code: 'INV-2043',
        unit: 'Block D · 01',
        amount: '₦1,100,000',
        status: 'Overdue',
        badgeClass: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 ring-1 ring-inset ring-rose-500/25',
    },
];

const supportingFeatures = [
    {
        title: 'Tenant & Lease Directory',
        description:
            'Keep tenant records, lease dates, unit allocations, and move-in documents organized in one searchable register.',
        icon: Users,
    },
    {
        title: 'Maintenance Requests',
        description:
            'Tenants submit repair tickets while managers assign technicians, track priority, and log resolution times.',
        icon: Wrench,
    },
    {
        title: 'Financial Reports',
        description:
            'Review monthly Naira revenue, outstanding service charges, and arrears by block without manual spreadsheets.',
        icon: BarChart3,
    },
    {
        title: 'Security & Activity Logs',
        description:
            'Maintain a clear audit trail of gate check-ins, payment updates, and staff activity across every estate.',
        icon: Activity,
    },
];

export default function Features() {
    return (
        <section
            id="features"
            className="scroll-mt-24 py-24 bg-surface-muted/50 border-b border-line"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-14">
                    <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-brass">
                        Capabilities
                    </p>
                    <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                        Built for how Nigerian estates operate every day
                    </h2>
                    <p className="mt-4 text-base text-ink-muted leading-relaxed">
                        Replace scattered spreadsheets, paper gate books, and manual follow-ups with one structured operating system for your blocks and units.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                    <div className="group md:col-span-2 lg:col-span-7 rounded-2xl bg-surface border border-line p-7 shadow-sm hover:border-brass/40 transition-colors flex flex-col justify-between">
                        <div>
                            <div className="w-11 h-11 rounded-xl bg-surface-muted text-ink flex items-center justify-center group-hover:bg-brand group-hover:text-brand-ink transition-colors">
                                <CreditCard className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                            </div>
                            <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                                Rent Collection & Naira Invoicing
                            </h3>
                            <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-xl">
                                Generate recurring rent and service charge invoices, send due-date reminders, and receive verified payments with an exact Naira ledger for every unit.
                            </p>
                        </div>

                        <div className="mt-6 rounded-xl bg-surface-muted/60 border border-line overflow-hidden">
                            <div className="flex items-center justify-between px-4 py-2.5 border-b border-line text-xs">
                                <span className="font-semibold text-ink">
                                    Rent & Service Charge Ledger
                                </span>
                                <span className="font-medium text-signal tabular-nums">
                                    92.5% on-time
                                </span>
                            </div>
                            <div className="divide-y divide-line bg-surface">
                                {sampleInvoices.map((invoice) => (
                                    <div
                                        key={invoice.code}
                                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="font-mono font-semibold text-ink tabular-nums">
                                                {invoice.code}
                                            </span>
                                            <span className="font-mono text-ink-muted truncate">
                                                {invoice.unit}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 flex-shrink-0">
                                            <span className="font-semibold text-ink tabular-nums">
                                                {invoice.amount}
                                            </span>
                                            <span
                                                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${invoice.badgeClass}`}
                                            >
                                                {invoice.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="group md:col-span-2 lg:col-span-5 rounded-2xl bg-surface border border-line p-7 shadow-sm hover:border-brass/40 transition-colors flex flex-col justify-between">
                        <div>
                            <div className="w-11 h-11 rounded-xl bg-surface-muted text-ink flex items-center justify-center group-hover:bg-brand group-hover:text-brand-ink transition-colors">
                                <ShieldCheck className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                            </div>
                            <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                                Gate Pass & Visitor Security
                            </h3>
                            <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                                Residents issue time-bound digital access codes while security personnel verify arrivals, log vehicle plates, and close passes in seconds.
                            </p>
                        </div>

                        <div className="mt-6 rounded-xl bg-surface-muted/70 border border-line p-4 text-ink">
                            <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-ink tabular-nums">
                                    <KeyRound className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                    Pass #ES-409
                                </span>
                                <span className="inline-flex items-center rounded-full bg-signal/10 px-2 py-0.5 text-[11px] font-medium text-signal ring-1 ring-signal/25">
                                    Verified
                                </span>
                            </div>
                            <div className="mt-3.5 grid grid-cols-2 gap-3 text-xs border-t border-line pt-3">
                                <div>
                                    <p className="text-[11px] text-ink-muted">Visitor</p>
                                    <p className="mt-0.5 font-medium text-ink">Sadiq Ibrahim</p>
                                </div>
                                <div>
                                    <p className="text-[11px] text-ink-muted">Host Unit</p>
                                    <p className="mt-0.5 font-mono font-medium text-ink">Block B · 04</p>
                                </div>
                                <div>
                                    <p className="text-[11px] text-ink-muted">Vehicle Plate</p>
                                    <p className="mt-0.5 font-mono font-medium text-ink tabular-nums">
                                        LSD-482KJ
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] text-ink-muted">Expires</p>
                                    <p className="mt-0.5 font-medium text-brass tabular-nums">
                                        Today · 6:00 PM
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {supportingFeatures.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={feature.title}
                                className="group md:col-span-1 lg:col-span-3 rounded-2xl bg-surface border border-line p-6 shadow-sm hover:border-brass/40 transition-colors"
                            >
                                <div className="w-11 h-11 rounded-xl bg-surface-muted text-ink flex items-center justify-center group-hover:bg-brand group-hover:text-brand-ink transition-colors">
                                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                                </div>
                                <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                                    {feature.title}
                                </h3>
                                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
