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
        badgeClass: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
    },
    {
        code: 'INV-2042',
        unit: 'Block B · 09',
        amount: '₦950,000',
        status: 'Paid',
        badgeClass: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
    },
    {
        code: 'INV-2043',
        unit: 'Block D · 01',
        amount: '₦1,100,000',
        status: 'Overdue',
        badgeClass: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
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
            className="scroll-mt-24 py-24 bg-slate-50 border-b border-slate-200/80"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-14">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
                        Capabilities
                    </p>
                    <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                        Built for how Nigerian estates operate every day
                    </h2>
                    <p className="mt-4 text-base text-slate-600 leading-relaxed">
                        Replace scattered spreadsheets, paper gate books, and manual follow-ups with one structured operating system for your blocks and units.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                    <div className="group md:col-span-2 lg:col-span-7 rounded-2xl bg-white border border-slate-200/80 p-7 shadow-sm hover:border-slate-300 transition-colors flex flex-col justify-between">
                        <div>
                            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                <CreditCard className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                            </div>
                            <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-950">
                                Rent Collection & Naira Invoicing
                            </h3>
                            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xl">
                                Generate recurring rent and service charge invoices, send due-date reminders, and receive verified payments with an exact Naira ledger for every unit.
                            </p>
                        </div>

                        <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden">
                            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200/80 text-xs">
                                <span className="font-semibold text-slate-900">
                                    Rent & Service Charge Ledger
                                </span>
                                <span className="font-medium text-emerald-700 tabular-nums">
                                    92.5% on-time
                                </span>
                            </div>
                            <div className="divide-y divide-slate-200/80 bg-white">
                                {sampleInvoices.map((invoice) => (
                                    <div
                                        key={invoice.code}
                                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="font-semibold text-slate-900 tabular-nums">
                                                {invoice.code}
                                            </span>
                                            <span className="text-slate-500 truncate">
                                                {invoice.unit}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 flex-shrink-0">
                                            <span className="font-semibold text-slate-950 tabular-nums">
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

                    <div className="group md:col-span-2 lg:col-span-5 rounded-2xl bg-white border border-slate-200/80 p-7 shadow-sm hover:border-slate-300 transition-colors flex flex-col justify-between">
                        <div>
                            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                <ShieldCheck className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                            </div>
                            <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-950">
                                Gate Pass & Visitor Security
                            </h3>
                            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                Residents issue time-bound digital access codes while security personnel verify arrivals, log vehicle plates, and close passes in seconds.
                            </p>
                        </div>

                        <div className="mt-6 rounded-xl bg-slate-950 border border-slate-800 p-4 text-slate-100">
                            <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white tabular-nums">
                                    <KeyRound className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.75} aria-hidden="true" />
                                    Pass #ES-409
                                </span>
                                <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400 ring-1 ring-emerald-500/30">
                                    Verified
                                </span>
                            </div>
                            <div className="mt-3.5 grid grid-cols-2 gap-3 text-xs border-t border-white/10 pt-3">
                                <div>
                                    <p className="text-[11px] text-slate-400">Visitor</p>
                                    <p className="mt-0.5 font-medium text-white">Sadiq Ibrahim</p>
                                </div>
                                <div>
                                    <p className="text-[11px] text-slate-400">Host Unit</p>
                                    <p className="mt-0.5 font-medium text-white">Block B · 04</p>
                                </div>
                                <div>
                                    <p className="text-[11px] text-slate-400">Vehicle Plate</p>
                                    <p className="mt-0.5 font-medium text-slate-200 tabular-nums">
                                        LSD-482KJ
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] text-slate-400">Expires</p>
                                    <p className="mt-0.5 font-medium text-emerald-400 tabular-nums">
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
                                className="group md:col-span-1 lg:col-span-3 rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:border-slate-300 transition-colors"
                            >
                                <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                                </div>
                                <h3 className="mt-5 text-base font-bold tracking-tight text-slate-950">
                                    {feature.title}
                                </h3>
                                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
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
