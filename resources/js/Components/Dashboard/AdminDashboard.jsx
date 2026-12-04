import React from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    Building2,
    CheckCircle2,
    CreditCard,
    KeyRound,
    MapPin,
    Ticket,
    TrendingDown,
    TrendingUp,
    Wrench,
} from 'lucide-react';
import RevenueChart from '@/Components/Dashboard/RevenueChart';
import { formatNaira, getStatusTone } from '@/utils/formatters';

function getInitials(name) {
    return (
        String(name ?? '')
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0] ?? '')
            .join('')
            .toUpperCase() || 'TN'
    );
}

export default function AdminDashboard({ data, activeEstate, user }) {
    if (!data || !activeEstate) {
        return (
            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-line bg-surface p-8 sm:p-10 text-center shadow-sm dark:shadow-none">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface-muted text-brass">
                    <Building2 className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                    Workspace Pending
                </p>
                <h2 className="mt-2 text-xl font-bold text-ink">
                    No estate assigned to your account yet
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Ask your estate administrator to assign you to an estate workspace so operational metrics, units, and collections appear here.
                </p>
            </div>
        );
    }

    const {
        metrics,
        monthly_collections: monthlyCollections = [],
        recent_payments: recentPayments = [],
        open_maintenance: openMaintenance = [],
        portfolio_snapshot: snapshot,
    } = data;

    const rentDelta = metrics?.rent_change_percent;
    const hasPositiveDelta = typeof rentDelta === 'number' && rentDelta >= 0;

    return (
        <div className="space-y-6">
            {/* Operational Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                        Estate Operations
                    </p>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                        {snapshot?.estate_name || activeEstate.name}
                    </h2>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted">
                        <span>Welcome back, {user?.first_name || 'Admin'}.</span>
                        {snapshot?.city && (
                            <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                                <MapPin className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                {snapshot.city}
                            </span>
                        )}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                        href={route('users.index')}
                        prefetch
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                    >
                        Manage Team
                    </Link>
                    <Link
                        href={route('properties.index')}
                        prefetch
                        className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-brand-ink hover:bg-brand-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                    >
                        Manage Units
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                </div>
            </div>

            {/* 4 Operational KPI Cards */}
            <section aria-label="Key estate metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-5">
                {/* 1. Primary Anchor Focal Card: Occupancy Rate */}
                <div className="flex flex-col justify-between rounded-2xl border border-brass/25 bg-anchor p-5 text-anchor-ink shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brass">
                            Occupancy Rate
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-anchor-ink/10 text-brass">
                            <Building2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                    </div>

                    <div className="mt-4">
                        <p className="font-display text-3xl font-bold tracking-tight tabular-nums text-anchor-ink">
                            {Number(metrics?.occupancy_rate ?? 0).toFixed(1)}%
                        </p>
                        <p className="mt-1 text-xs text-anchor-muted tabular-nums">
                            {metrics?.occupied_units ?? 0} of {metrics?.total_units ?? 0} units occupied
                        </p>
                    </div>

                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-anchor-ink/15">
                        <div
                            className="h-full rounded-full bg-brass transition-all"
                            style={{ width: `${Math.min(100, Math.max(0, Number(metrics?.occupancy_rate ?? 0)))}%` }}
                        />
                    </div>
                </div>

                {/* 2. Rent Collected This Month */}
                <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm dark:shadow-none">
                    <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            Rent Collected
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-muted text-ink-muted">
                            <CreditCard className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                    </div>

                    <div className="mt-4">
                        <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink tabular-nums">
                            {formatNaira(metrics?.rent_collected_month)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                            {typeof rentDelta === 'number' ? (
                                <span
                                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                                        hasPositiveDelta
                                            ? 'bg-signal/10 text-signal ring-1 ring-inset ring-signal/25'
                                            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 ring-1 ring-inset ring-rose-500/25'
                                    }`}
                                >
                                    {hasPositiveDelta ? (
                                        <TrendingUp className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                                    ) : (
                                        <TrendingDown className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                                    )}
                                    {hasPositiveDelta ? `+${rentDelta}%` : `${rentDelta}%`}
                                </span>
                            ) : (
                                <span className="rounded-full bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                                    Current month
                                </span>
                            )}
                            <span className="text-xs text-ink-muted">vs last month</span>
                        </div>
                    </div>
                </div>

                {/* 3. Open Maintenance */}
                <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm dark:shadow-none">
                    <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            Open Maintenance
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-muted text-ink-muted">
                            <Wrench className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                    </div>

                    <div className="mt-4">
                        <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink tabular-nums">
                            {metrics?.open_maintenance_count ?? 0}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                            {(metrics?.high_priority_maintenance_count ?? 0) > 0 ? (
                                <span className="inline-flex items-center rounded-full bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/25 tabular-nums">
                                    {metrics.high_priority_maintenance_count} high priority
                                </span>
                            ) : (
                                <span className="inline-flex items-center rounded-full bg-signal/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-signal ring-1 ring-inset ring-signal/25">
                                    No urgent issues
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* 4. Active Tenancies & Gate Passes */}
                <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm dark:shadow-none">
                    <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            Active Tenancies
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-muted text-ink-muted">
                            <KeyRound className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                    </div>

                    <div className="mt-4">
                        <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink tabular-nums">
                            {metrics?.active_tenancies_count ?? 0}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-ink-muted tabular-nums">
                            <Ticket className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} aria-hidden="true" />
                            <span>{metrics?.active_gate_passes_count ?? 0} active gate passes</span>
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Operational Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left Column: Collections Chart + Open Maintenance */}
                <div className="space-y-6 lg:col-span-8">
                    <RevenueChart data={monthlyCollections} />

                    {/* Open Maintenance Queue */}
                    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-sm dark:shadow-none">
                        <div className="mb-4 flex items-center justify-between gap-4">
                            <div>
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                                    Operations Queue
                                </p>
                                <h2 className="mt-1 text-base font-bold text-ink">
                                    Open Maintenance Requests
                                </h2>
                            </div>
                            <span className="rounded-full bg-surface-muted px-2.5 py-1 font-mono text-xs font-semibold text-ink-muted tabular-nums">
                                {metrics?.open_maintenance_count ?? 0} open
                            </span>
                        </div>

                        {openMaintenance.length === 0 ? (
                            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface-muted/40 px-6 py-10 text-center">
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal/10 text-signal ring-1 ring-inset ring-signal/25">
                                    <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                                </span>
                                <p className="mt-3 text-sm font-semibold text-ink">All caught up</p>
                                <p className="mt-1 text-xs text-ink-muted">
                                    There are no open maintenance requests for {snapshot?.estate_name || activeEstate.name}.
                                </p>
                            </div>
                        ) : (
                            <div className="divide-y divide-line overflow-hidden rounded-xl border border-line">
                                {openMaintenance.map((ticket) => (
                                    <div
                                        key={ticket.id}
                                        className="flex flex-col gap-2 px-4 py-3 hover:bg-surface-muted/50 transition-colors sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-ink">
                                                {ticket.title}
                                            </p>
                                            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                                                <span className="font-mono">{ticket.unit_label}</span>
                                                <span aria-hidden="true">&middot;</span>
                                                <span>{ticket.created_at}</span>
                                            </p>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2">
                                            <span
                                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${getStatusTone(
                                                    ticket.priority
                                                )}`}
                                            >
                                                {ticket.priority}
                                            </span>
                                            <span
                                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${getStatusTone(
                                                    ticket.status
                                                )}`}
                                            >
                                                {ticket.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                {/* Right Column: Recent Estate Payments + Portfolio Snapshot */}
                <div className="space-y-6 lg:col-span-4">
                    {/* Recent Estate Payments */}
                    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-sm dark:shadow-none">
                        <div className="mb-4 flex items-center justify-between gap-2">
                            <div>
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                                    Cashflow
                                </p>
                                <h2 className="mt-1 text-base font-bold text-ink">
                                    Recent Payments
                                </h2>
                            </div>
                        </div>

                        {recentPayments.length === 0 ? (
                            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface-muted/40 px-5 py-8 text-center">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-brass">
                                    <CreditCard className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                                </span>
                                <p className="mt-3 text-sm font-semibold text-ink">No payments yet</p>
                                <p className="mt-1 text-xs text-ink-muted">
                                    Tenant rent payments in this estate will appear here once recorded.
                                </p>
                            </div>
                        ) : (
                            <div className="divide-y divide-line">
                                {recentPayments.map((payment) => (
                                    <div
                                        key={payment.id}
                                        className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-muted border border-line font-mono text-xs font-semibold text-ink">
                                                {getInitials(payment.tenant_name)}
                                            </span>
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-ink">
                                                    {payment.tenant_name}
                                                </p>
                                                <p className="truncate text-xs text-ink-muted">
                                                    <span className="font-mono">{payment.unit_label}</span> &middot; {payment.paid_at}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="shrink-0 text-right">
                                            <p className="text-sm font-bold text-ink tabular-nums">
                                                {formatNaira(payment.amount)}
                                            </p>
                                            <span
                                                className={`mt-0.5 inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${getStatusTone(
                                                    payment.status
                                                )}`}
                                            >
                                                {payment.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Portfolio Snapshot */}
                    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-sm dark:shadow-none">
                        <div className="mb-4 flex items-center justify-between gap-2">
                            <div>
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                                    Portfolio Snapshot
                                </p>
                                <h2 className="mt-1 text-base font-bold text-ink">
                                    Unit Distribution
                                </h2>
                            </div>
                            <Link
                                href={route('properties.index')}
                                prefetch
                                className="text-xs font-semibold text-brass hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                            >
                                View all
                            </Link>
                        </div>

                        {/* Status Mix */}
                        <div className="grid grid-cols-3 gap-2 rounded-xl border border-line bg-surface-muted/50 p-3 text-center">
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Occupied</p>
                                <p className="mt-1 text-base font-bold text-signal tabular-nums">
                                    {metrics?.occupied_units ?? 0}
                                </p>
                            </div>
                            <div className="border-x border-line">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Vacant</p>
                                <p className="mt-1 text-base font-bold text-ink tabular-nums">
                                    {metrics?.vacant_units ?? 0}
                                </p>
                            </div>
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Maint.</p>
                                <p className="mt-1 text-base font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                                    {metrics?.maintenance_units ?? 0}
                                </p>
                            </div>
                        </div>

                        {/* Block Breakdown */}
                        <div className="mt-5 space-y-3.5">
                            {(snapshot?.blocks ?? []).length === 0 ? (
                                <p className="text-xs text-ink-muted">No blocks configured yet.</p>
                            ) : (
                                snapshot.blocks.map((block) => {
                                    const pct =
                                        block.units_count > 0
                                            ? Math.round((block.occupied_units_count / block.units_count) * 100)
                                            : 0;

                                    return (
                                        <div key={block.id}>
                                            <div className="flex items-center justify-between gap-2 text-xs">
                                                <span className="truncate font-medium text-ink">{block.name}</span>
                                                <span className="shrink-0 font-mono text-ink-muted tabular-nums">
                                                    {block.occupied_units_count}/{block.units_count} occupied
                                                </span>
                                            </div>
                                            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                                                <div
                                                    className="h-full rounded-full bg-brass transition-all"
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
