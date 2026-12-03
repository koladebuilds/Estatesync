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
        badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
    },
    {
        id: 'INV-3105',
        tenant: 'Ibrahim Danjuma',
        unit: 'Block B · 07',
        due: 'Due Dec 05',
        amount: '₦1,200,000',
        status: 'Paid',
        badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
    },
    {
        id: 'INV-3106',
        tenant: 'Ngozi Eze',
        unit: 'Block C · 01',
        due: '4 days overdue',
        amount: '₦850,000',
        status: 'Overdue',
        badge: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
    },
    {
        id: 'INV-3107',
        tenant: 'Seyi Ogunleye',
        unit: 'Block A · 09',
        due: 'Due Dec 10',
        amount: '₦800,000',
        status: 'Pending',
        badge: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20',
    },
];

const recentPasses = [
    {
        code: '#ES-408',
        visitor: 'Emeka Obi (Technician)',
        unit: 'Block C · 04',
        time: 'Checked out · 09:42 AM',
        status: 'Closed',
        badge: 'bg-slate-100 text-slate-600',
    },
    {
        code: '#ES-410',
        visitor: 'Zainab Bello',
        unit: 'Block A · 11',
        time: 'Expected · 2:00 PM',
        status: 'Scheduled',
        badge: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20',
    },
];

const maintenanceTickets = [
    {
        id: 'MT-118',
        title: 'Borehole pressure pump fault',
        location: 'Block B Utility Room',
        assignee: 'Musa A. (Plumbing)',
        priority: 'High',
        priorityClass: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
        status: 'In Progress',
    },
    {
        id: 'MT-119',
        title: 'Inverter changeover switch inspection',
        location: 'Block A · Unit 05',
        assignee: 'Tobi K. (Electrical)',
        priority: 'Medium',
        priorityClass: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20',
        status: 'Assigned',
    },
    {
        id: 'MT-120',
        title: 'Perimeter floodlight replacement',
        location: 'Main Gate East Wing',
        assignee: 'Facility Team',
        priority: 'Normal',
        priorityClass: 'bg-slate-100 text-slate-700',
        status: 'Resolved',
    },
];

export default function Overview() {
    const [activeTab, setActiveTab] = useState('invoices');

    return (
        <section
            id="overview"
            className="scroll-mt-24 py-24 bg-white border-b border-slate-200/80"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
                            Product Overview
                        </p>
                        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                            See every estate operation in one workspace
                        </h2>
                        <p className="mt-4 text-base text-slate-600 leading-relaxed">
                            Switch between rent ledgers, live gate pass verification, and maintenance queues without losing context across your properties.
                        </p>

                        <ul className="mt-8 space-y-3.5">
                            {benefits.map((benefit) => (
                                <li key={benefit} className="flex items-start gap-3 text-sm text-slate-700">
                                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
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
                            className="inline-flex w-full sm:w-auto rounded-2xl bg-slate-100 p-1.5 border border-slate-200/80 mb-4 gap-1"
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
                                        className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                                            isActive
                                                ? 'bg-slate-950 text-white shadow-sm'
                                                : 'text-slate-600 hover:text-slate-950'
                                        }`}
                                    >
                                        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
                            <div className="flex items-center justify-between gap-3 bg-slate-950 px-5 py-3.5 text-slate-100">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <Building2 className="h-4 w-4 text-emerald-400 flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                                    <span className="text-xs font-semibold text-white truncate">
                                        Victoria Crest Estate · Ikoyi
                                    </span>
                                </div>
                                <span className="text-[11px] font-medium text-emerald-400 tabular-nums flex-shrink-0">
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
                                        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                                            <p className="text-xs text-slate-500">Collected (Dec)</p>
                                            <p className="mt-1 text-lg sm:text-xl font-bold text-slate-950 tabular-nums">
                                                ₦2,850,000
                                            </p>
                                        </div>
                                        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                                            <p className="text-xs text-slate-500">Overdue Balance</p>
                                            <p className="mt-1 text-lg sm:text-xl font-bold text-rose-600 tabular-nums">
                                                ₦850,000
                                            </p>
                                        </div>
                                    </div>

                                    <div className="overflow-x-auto rounded-xl border border-slate-200/80">
                                        <table className="min-w-full divide-y divide-slate-200/80 text-left">
                                            <thead className="bg-slate-50">
                                                <tr>
                                                    <th className="py-2.5 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                                        Tenant / Unit
                                                    </th>
                                                    <th className="py-2.5 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 text-right">
                                                        Amount
                                                    </th>
                                                    <th className="py-2.5 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 text-right">
                                                        Status
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-200/80 bg-white text-xs">
                                                {invoiceRows.map((row) => (
                                                    <tr key={row.id} className="hover:bg-slate-50/80">
                                                        <td className="py-3 px-3.5">
                                                            <p className="font-semibold text-slate-950">
                                                                {row.tenant}
                                                            </p>
                                                            <p className="text-[11px] text-slate-500">
                                                                {row.unit} · {row.due}
                                                            </p>
                                                        </td>
                                                        <td className="py-3 px-3.5 text-right font-semibold text-slate-950 tabular-nums whitespace-nowrap">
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
                                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 text-slate-100">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="flex items-center gap-2">
                                                <ShieldCheck className="h-4 w-4 text-emerald-400" strokeWidth={1.75} aria-hidden="true" />
                                                <span className="text-xs font-semibold text-white">
                                                    Active Visitor Verification
                                                </span>
                                            </div>
                                            <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400 ring-1 ring-emerald-500/30">
                                                Valid Entry Code
                                            </span>
                                        </div>

                                        <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 pt-4">
                                            <div>
                                                <p className="text-[11px] uppercase tracking-wider text-slate-400">
                                                    Access Code
                                                </p>
                                                <p className="mt-1 text-2xl font-bold tracking-tight text-white tabular-nums">
                                                    #ES-409
                                                </p>
                                            </div>
                                            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                                                <div>
                                                    <p className="text-[11px] text-slate-400">Visitor</p>
                                                    <p className="font-medium text-white">Kelechi Nwosu</p>
                                                </div>
                                                <div>
                                                    <p className="text-[11px] text-slate-400">Vehicle</p>
                                                    <p className="font-medium text-slate-200 tabular-nums">
                                                        KJA-904EQ
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-[11px] text-slate-400">Host</p>
                                                    <p className="font-medium text-white">Block A · 08</p>
                                                </div>
                                                <div>
                                                    <p className="text-[11px] text-slate-400">Expires</p>
                                                    <p className="font-medium text-emerald-400 tabular-nums">
                                                        Today · 7:30 PM
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-200/80">
                                        {recentPasses.map((pass) => (
                                            <div
                                                key={pass.code}
                                                className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
                                            >
                                                <div className="min-w-0">
                                                    <p className="font-semibold text-slate-950 truncate">
                                                        <span className="tabular-nums mr-1.5">{pass.code}</span>
                                                        {pass.visitor}
                                                    </p>
                                                    <p className="text-[11px] text-slate-500 mt-0.5">
                                                        {pass.unit} · {pass.time}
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
                                            className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                        >
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                                                        {ticket.id}
                                                    </span>
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${ticket.priorityClass}`}
                                                    >
                                                        {ticket.priority} Priority
                                                    </span>
                                                </div>
                                                <p className="mt-1.5 text-sm font-semibold text-slate-950">
                                                    {ticket.title}
                                                </p>
                                                <p className="mt-0.5 text-xs text-slate-500">
                                                    {ticket.location} · {ticket.assignee}
                                                </p>
                                            </div>
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200/80 px-3 py-1 text-xs font-medium text-slate-700 self-start sm:self-center flex-shrink-0">
                                                <Clock className="h-3.5 w-3.5 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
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
