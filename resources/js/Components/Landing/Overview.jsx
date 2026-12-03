import React, { useState } from 'react';
import {
    Building2,
    Check,
    Clock,
    CreditCard,
    KeyRound,
    ShieldCheck,
    Wrench,
} from 'lucide-react';

const benefits = [
    'Real-time occupancy across blocks and unit types',
    'Automated Naira rent and service-charge tracking',
    'Instant visitor gate pass generation and verification',
    'Priority-tracked maintenance tickets with clear ownership',
];

const previewTabs = [
    { id: 'invoices', label: 'Rent & Invoices', icon: CreditCard },
    { id: 'gate-passes', label: 'Gate Passes', icon: KeyRound },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench },
];

const invoiceRows = [
    {
        id: 'INV-3104',
        tenant: 'Dr. Folake Adeyemi',
        unit: 'Block A · 02',
        due: 'Due Dec 05',
        amount: '₦1,650,000',
        status: 'Paid',
        badge: 'bg-signal/10 text-signal ring-1 ring-inset ring-signal/25',
    },
    {
        id: 'INV-3105',
        tenant: 'Ibrahim Danjuma',
        unit: 'Block B · 07',
        due: 'Due Dec 05',
        amount: '₦1,200,000',
        status: 'Paid',
        badge: 'bg-signal/10 text-signal ring-1 ring-inset ring-signal/25',
    },
    {
        id: 'INV-3106',
        tenant: 'Ngozi Eze',
        unit: 'Block C · 01',
        due: '4 days overdue',
        amount: '₦850,000',
        status: 'Overdue',
        badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 ring-1 ring-inset ring-rose-500/25',
    },
    {
        id: 'INV-3107',
        tenant: 'Seyi Ogunleye',
        unit: 'Block A · 09',
        due: 'Due Dec 10',
        amount: '₦800,000',
        status: 'Pending',
        badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/25',
    },
];

const recentPasses = [
    {
        code: '#ES-408',
        visitor: 'Emeka Obi (Technician)',
        unit: 'Block C · 04',
        time: 'Checked out · 09:42 AM',
        status: 'Closed',
        badge: 'bg-surface-muted text-ink-muted ring-1 ring-inset ring-line',
    },
    {
        code: '#ES-410',
        visitor: 'Zainab Bello',
        unit: 'Block A · 11',
        time: 'Expected · 2:00 PM',
        status: 'Scheduled',
        badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/25',
    },
];

const maintenanceTickets = [
    {
        id: 'MT-118',
        title: 'Borehole pressure pump fault',
        location: 'Block B Utility Room',
        assignee: 'Musa A. (Plumbing)',
        priority: 'High',
        priorityClass: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 ring-1 ring-inset ring-rose-500/25',
        status: 'In Progress',
    },
    {
        id: 'MT-119',
        title: 'Inverter changeover switch inspection',
        location: 'Block A · Unit 05',
        assignee: 'Tobi K. (Electrical)',
        priority: 'Medium',
        priorityClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/25',
        status: 'Assigned',
    },
    {
        id: 'MT-120',
        title: 'Perimeter floodlight replacement',
        location: 'Main Gate East Wing',
        assignee: 'Facility Team',
        priority: 'Normal',
        priorityClass: 'bg-surface-muted text-ink-muted ring-1 ring-inset ring-line',
        status: 'Resolved',
    },
];

export default function Overview() {
    const [activeTab, setActiveTab] = useState('invoices');

    return (
        <section
            id="overview"
            className="scroll-mt-24 py-24 bg-surface border-b border-line"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5">
                        <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-brass">
                            Product Overview
                        </p>
                        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                            See every estate operation in one workspace
                        </h2>
                        <p className="mt-4 text-base text-ink-muted leading-relaxed">
                            Switch between rent ledgers, live gate pass verification, and maintenance queues without losing context across your properties.
                        </p>

                        <ul className="mt-8 space-y-3.5">
                            {benefits.map((benefit) => (
                                <li key={benefit} className="flex items-start gap-3 text-sm text-ink">
                                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brass/10 text-brass ring-1 ring-inset ring-brass/30">
                                        <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                                    </span>
                                    <span className="font-medium leading-relaxed">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-7">
                        <div
                            role="tablist"
                            aria-label="EstateSync workspace previews"
                            className="inline-flex w-full sm:w-auto rounded-2xl bg-surface-muted p-1.5 border border-line mb-4 gap-1"
                        >
                            {previewTabs.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        role="tab"
                                        id={`overview-tab-${tab.id}`}
                                        aria-selected={isActive}
                                        aria-controls={`overview-panel-${tab.id}`}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                                            isActive
                                                ? 'bg-brand text-brand-ink shadow-sm'
                                                : 'text-ink-muted hover:text-ink'
                                        }`}
                                    >
                                        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="rounded-2xl bg-surface border border-line shadow-sm overflow-hidden">
                            <div className="flex items-center justify-between gap-3 bg-surface-muted/70 px-5 py-3.5 text-ink border-b border-line">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <Building2 className="h-4 w-4 text-brass flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                                    <span className="text-xs font-semibold text-ink truncate">
                                        Victoria Crest Estate · Ikoyi
                                    </span>
                                </div>
                                <span className="text-[11px] font-medium text-signal tabular-nums flex-shrink-0">
                                    32 Units Active
                                </span>
                            </div>

                            {activeTab === 'invoices' && (
                                <div
                                    id="overview-panel-invoices"
                                    role="tabpanel"
                                    aria-labelledby="overview-tab-invoices"
                                    className="p-5"
                                >
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        <div className="rounded-xl bg-surface-muted/60 border border-line p-3.5">
                                            <p className="text-xs text-ink-muted">Collected (Dec)</p>
                                            <p className="mt-1 text-lg sm:text-xl font-bold text-ink tabular-nums">
                                                ₦2,850,000
                                            </p>
                                        </div>
                                        <div className="rounded-xl bg-surface-muted/60 border border-line p-3.5">
                                            <p className="text-xs text-ink-muted">Overdue Balance</p>
                                            <p className="mt-1 text-lg sm:text-xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                                                ₦850,000
                                            </p>
                                        </div>
                                    </div>

                                    <div className="overflow-x-auto rounded-xl border border-line">
                                        <table className="min-w-full divide-y divide-line text-left">
                                            <thead className="bg-surface-muted/60">
                                                <tr>
                                                    <th className="py-2.5 px-3.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-muted">
                                                        Tenant / Unit
                                                    </th>
                                                    <th className="py-2.5 px-3.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-muted text-right">
                                                        Amount
                                                    </th>
                                                    <th className="py-2.5 px-3.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-muted text-right">
                                                        Status
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-line bg-surface text-xs">
                                                {invoiceRows.map((row) => (
                                                    <tr key={row.id} className="hover:bg-surface-muted/40">
                                                        <td className="py-3 px-3.5">
                                                            <p className="font-semibold text-ink">
                                                                {row.tenant}
                                                            </p>
                                                            <p className="text-[11px] text-ink-muted">
                                                                <span className="font-mono">{row.unit}</span> · {row.due}
                                                            </p>
                                                        </td>
                                                        <td className="py-3 px-3.5 text-right font-semibold text-ink tabular-nums whitespace-nowrap">
                                                            {row.amount}
                                                        </td>
                                                        <td className="py-3 px-3.5 text-right whitespace-nowrap">
                                                            <span
                                                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${row.badge}`}
                                                            >
                                                                {row.status}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'gate-passes' && (
                                <div
                                    id="overview-panel-gate-passes"
                                    role="tabpanel"
                                    aria-labelledby="overview-tab-gate-passes"
                                    className="p-5 space-y-4"
                                >
                                    <div className="rounded-xl bg-surface-muted/70 border border-line p-4 text-ink">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="flex items-center gap-2">
                                                <ShieldCheck className="h-4 w-4 text-signal" strokeWidth={1.75} aria-hidden="true" />
                                                <span className="text-xs font-semibold text-ink">
                                                    Active Visitor Verification
                                                </span>
                                            </div>
                                            <span className="inline-flex items-center rounded-full bg-signal/10 px-2.5 py-0.5 text-[11px] font-medium text-signal ring-1 ring-signal/25">
                                                Valid Entry Code
                                            </span>
                                        </div>

                                        <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-line pt-4">
                                            <div>
                                                <p className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                                                    Access Code
                                                </p>
                                                <p className="mt-1 text-2xl font-mono font-semibold tracking-tight text-ink tabular-nums">
                                                    #ES-409
                                                </p>
                                            </div>
                                            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                                                <div>
                                                    <p className="text-[11px] text-ink-muted">Visitor</p>
                                                    <p className="font-medium text-ink">Kelechi Nwosu</p>
                                                </div>
                                                <div>
                                                    <p className="text-[11px] text-ink-muted">Vehicle</p>
                                                    <p className="font-mono font-medium text-ink tabular-nums">
                                                        KJA-904EQ
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-[11px] text-ink-muted">Host</p>
                                                    <p className="font-mono font-medium text-ink">Block A · 08</p>
                                                </div>
                                                <div>
                                                    <p className="text-[11px] text-ink-muted">Expires</p>
                                                    <p className="font-medium text-brass tabular-nums">
                                                        Today · 7:30 PM
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="rounded-xl border border-line divide-y divide-line">
                                        {recentPasses.map((pass) => (
                                            <div
                                                key={pass.code}
                                                className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
                                            >
                                                <div className="min-w-0">
                                                    <p className="font-semibold text-ink truncate">
                                                        <span className="font-mono tabular-nums mr-1.5">{pass.code}</span>
                                                        {pass.visitor}
                                                    </p>
                                                    <p className="text-[11px] text-ink-muted mt-0.5">
                                                        <span className="font-mono">{pass.unit}</span> · {pass.time}
                                                    </p>
                                                </div>
                                                <span
                                                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium flex-shrink-0 ${pass.badge}`}
                                                >
                                                    {pass.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'maintenance' && (
                                <div
                                    id="overview-panel-maintenance"
                                    role="tabpanel"
                                    aria-labelledby="overview-tab-maintenance"
                                    className="p-5 space-y-3"
                                >
                                    {maintenanceTickets.map((ticket) => (
                                        <div
                                            key={ticket.id}
                                            className="rounded-xl border border-line bg-surface-muted/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                        >
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[11px] font-mono font-semibold text-ink-muted tabular-nums">
                                                        {ticket.id}
                                                    </span>
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${ticket.priorityClass}`}
                                                    >
                                                        {ticket.priority} Priority
                                                    </span>
                                                </div>
                                                <p className="mt-1.5 text-sm font-semibold text-ink">
                                                    {ticket.title}
                                                </p>
                                                <p className="mt-0.5 text-xs text-ink-muted">
                                                    {ticket.location} · {ticket.assignee}
                                                </p>
                                            </div>
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-line px-3 py-1 text-xs font-medium text-ink self-start sm:self-center flex-shrink-0">
                                                <Clock
                                                    className={`h-3.5 w-3.5 ${
                                                        ticket.status === 'Resolved'
                                                            ? 'text-signal'
                                                            : 'text-brass'
                                                    }`}
                                                    strokeWidth={1.75}
                                                    aria-hidden="true"
                                                />
                                                {ticket.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
