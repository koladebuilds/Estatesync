import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import {
    Bath,
    BedDouble,
    Building2,
    Calendar,
    CheckCircle2,
    CreditCard,
    Home,
    MapPin,
    RefreshCw,
    Ticket,
    Wrench,
} from 'lucide-react';
import { formatNaira, getStatusTone } from '@/utils/formatters';

export default function TenantDashboard({ data, user }) {
    const [refreshing, setRefreshing] = useState(false);

    const handleRefresh = () => {
        setRefreshing(true);
        router.reload({
            only: ['workspace', 'tenant_dashboard'],
            onFinish: () => setRefreshing(false),
        });
    };

    if (!data?.has_active_tenancy || !data?.lease) {
        return (
            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-line bg-surface p-8 sm:p-10 text-center shadow-sm dark:shadow-none">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface-muted text-brass">
                    <Home className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                    Resident Portal
                </p>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-ink">
                    Your residence isn&apos;t linked yet
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    Welcome, {user?.first_name || 'Resident'}. Your account is active, and your apartment lease will appear here as soon as your estate manager assigns your unit.
                </p>

                <div className="mt-6 flex justify-center">
                    <button
                        type="button"
                        disabled={refreshing}
                        onClick={handleRefresh}
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-muted px-4 py-2.5 text-sm font-semibold text-ink hover:bg-line/70 disabled:opacity-60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                        <RefreshCw
                            className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                        {refreshing ? 'Checking status...' : 'Check for updates'}
                    </button>
                </div>
            </div>
        );
    }

    const {
        lease,
        billing,
        active_gate_passes_count: activeGatePassesCount = 0,
        gate_passes: gatePasses = [],
        open_maintenance_count: openMaintenanceCount = 0,
        maintenance_requests: maintenanceRequests = [],
        payment_history: paymentHistory = [],
    } = data;

    return (
        <div className="space-y-6">
            {/* Primary Focal Anchor Card: Active Residence & Lease Summary */}
            <section className="rounded-2xl border border-brass/25 bg-anchor p-6 sm:p-7 text-anchor-ink shadow-sm">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                                My Residence
                            </span>
                            <span className="inline-flex items-center rounded-full bg-signal/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-signal ring-1 ring-inset ring-signal/30">
                                {lease.status}
                            </span>
                        </div>

                        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-anchor-ink">
                            {lease.unit_title}
                            {lease.block_name ? ` · ${lease.block_name}` : ''}
                        </h2>

                        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-anchor-muted">
                            <span className="inline-flex items-center gap-1.5">
                                <Building2 className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                {lease.estate_name}
                            </span>
                            {lease.estate_city && (
                                <span className="inline-flex items-center gap-1">
                                    <MapPin className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                    {lease.estate_city}
                                </span>
                            )}
                        </p>

                        {/* Unit Metadata Badges */}
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                            {lease.property_code && (
                                <span className="rounded-lg bg-anchor-ink/10 px-2.5 py-1 font-mono text-xs text-anchor-ink">
                                    {lease.property_code}
                                </span>
                            )}
                            {lease.unit_type && (
                                <span className="rounded-lg bg-anchor-ink/10 px-2.5 py-1 text-xs font-medium text-anchor-muted">
                                    {lease.unit_type}
                                </span>
                            )}
                            {lease.bedrooms > 0 && (
                                <span className="inline-flex items-center gap-1 rounded-lg bg-anchor-ink/10 px-2.5 py-1 text-xs text-anchor-muted tabular-nums">
                                    <BedDouble className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                    {lease.bedrooms} {lease.bedrooms === 1 ? 'Bed' : 'Beds'}
                                </span>
                            )}
                            {lease.bathrooms > 0 && (
                                <span className="inline-flex items-center gap-1 rounded-lg bg-anchor-ink/10 px-2.5 py-1 text-xs text-anchor-muted tabular-nums">
                                    <Bath className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                    {lease.bathrooms} {lease.bathrooms === 1 ? 'Bath' : 'Baths'}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-1 border-t border-anchor-ink/10 pt-4 lg:border-t-0 lg:pt-0 lg:text-right">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-anchor-muted">
                            Lease Rent
                        </p>
                        <p className="font-display text-2xl font-bold text-anchor-ink tabular-nums">
                            {formatNaira(lease.rent_amount)}
                        </p>
                        <p className="inline-flex items-center gap-1.5 text-xs text-anchor-muted lg:justify-end">
                            <Calendar className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} aria-hidden="true" />
                            <span>
                                Move-in {lease.move_in_date}
                                {lease.move_out_date ? ` · Ends ${lease.move_out_date}` : ''}
                            </span>
                        </p>
                    </div>
                </div>
            </section>

            {/* 3 Resident Summary Cards */}
            <section aria-label="Resident summary" className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
                {/* Rent Balance */}
                <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm dark:shadow-none">
                    <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            Current Rent Balance
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-muted text-ink-muted">
                            <CreditCard className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                    </div>

                    <div className="mt-4">
                        <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink tabular-nums">
                            {formatNaira(billing?.current_balance)}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${getStatusTone(
                                    billing?.status
                                )}`}
                            >
                                {billing?.status || 'Paid'}
                            </span>
                            <span className="text-xs text-ink-muted">
                                {billing?.next_due_date
                                    ? `Next due ${billing.next_due_date}`
                                    : 'No unpaid invoices'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Active Gate Passes */}
                <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-sm dark:shadow-none">
                    <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            Active Gate Passes
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-muted text-ink-muted">
                            <Ticket className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                    </div>

                    <div className="mt-4">
                        <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink tabular-nums">
                            {activeGatePassesCount}
                        </p>
                        <p className="mt-2 text-xs text-ink-muted">
                            Valid visitor access passes linked to your unit
                        </p>
                    </div>
                </div>

                {/* Open Maintenance */}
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
                            {openMaintenanceCount}
                        </p>
                        <p className="mt-2 text-xs text-ink-muted">
                            {openMaintenanceCount === 0
                                ? 'No unresolved requests for your unit'
                                : 'Active repair tickets being tracked'}
                        </p>
                    </div>
                </div>
            </section>

            {/* 2-Column Resident Details Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left Column: Payment History + Maintenance */}
                <div className="space-y-6 lg:col-span-7">
                    {/* Personal Payment History */}
                    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-sm dark:shadow-none">
                        <div className="mb-4 flex items-center justify-between gap-4">
                            <div>
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                                    Billing History
                                </p>
                                <h3 className="mt-1 text-base font-bold text-ink">
                                    My Recent Payments
                                </h3>
                            </div>
                        </div>

                        {paymentHistory.length === 0 ? (
                            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface-muted/40 px-6 py-9 text-center">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-brass">
                                    <CreditCard className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                                </span>
                                <p className="mt-3 text-sm font-semibold text-ink">No payment history yet</p>
                                <p className="mt-1 text-xs text-ink-muted">
                                    Your rent and service-charge receipts will appear here once recorded.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto rounded-xl border border-line">
                                <table className="min-w-full divide-y divide-line text-sm">
                                    <thead className="bg-surface-muted/70">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                                Reference
                                            </th>
                                            <th className="px-4 py-3 text-left font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                                Date
                                            </th>
                                            <th className="px-4 py-3 text-left font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                                Status
                                            </th>
                                            <th className="px-4 py-3 text-right font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                                Amount
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-line bg-surface">
                                        {paymentHistory.map((payment) => (
                                            <tr key={payment.id} className="hover:bg-surface-muted/50 transition-colors">
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <p className="font-mono text-xs font-semibold text-ink">
                                                        {payment.reference}
                                                    </p>
                                                    <p className="text-[11px] text-ink-muted">
                                                        {payment.invoice_number} &middot; {payment.method}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap text-xs text-ink-muted">
                                                    {payment.paid_at}
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${getStatusTone(
                                                            payment.status
                                                        )}`}
                                                    >
                                                        {payment.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap text-right font-semibold text-ink tabular-nums">
                                                    {formatNaira(payment.amount)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>

                    {/* Personal Maintenance Requests */}
                    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-sm dark:shadow-none">
                        <div className="mb-4 flex items-center justify-between gap-4">
                            <div>
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                                    Unit Care
                                </p>
                                <h3 className="mt-1 text-base font-bold text-ink">
                                    My Maintenance Requests
                                </h3>
                            </div>
                            <span className="rounded-full bg-surface-muted px-2.5 py-1 font-mono text-xs font-semibold text-ink-muted tabular-nums">
                                {openMaintenanceCount} open
                            </span>
                        </div>

                        {maintenanceRequests.length === 0 ? (
                            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface-muted/40 px-6 py-9 text-center">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-signal/10 text-signal ring-1 ring-inset ring-signal/25">
                                    <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                                </span>
                                <p className="mt-3 text-sm font-semibold text-ink">Everything looks good</p>
                                <p className="mt-1 text-xs text-ink-muted">
                                    You haven&apos;t logged any maintenance tickets for {lease.unit_title} yet.
                                </p>
                            </div>
                        ) : (
                            <div className="divide-y divide-line overflow-hidden rounded-xl border border-line">
                                {maintenanceRequests.map((ticket) => (
                                    <div
                                        key={ticket.id}
                                        className="flex flex-col gap-2 px-4 py-3 hover:bg-surface-muted/50 transition-colors sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-ink">
                                                {ticket.title}
                                            </p>
                                            <p className="mt-0.5 text-xs text-ink-muted">{ticket.created_at}</p>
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

                {/* Right Column: Active Gate Passes */}
                <div className="lg:col-span-5">
                    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-sm dark:shadow-none">
                        <div className="mb-4 flex items-center justify-between gap-4">
                            <div>
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                                    Visitor Access
                                </p>
                                <h3 className="mt-1 text-base font-bold text-ink">
                                    My Active Gate Passes
                                </h3>
                            </div>
                            <span className="rounded-full bg-surface-muted px-2.5 py-1 font-mono text-xs font-semibold text-ink-muted tabular-nums">
                                {activeGatePassesCount} active
                            </span>
                        </div>

                        {gatePasses.length === 0 ? (
                            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface-muted/40 px-6 py-10 text-center">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-brass">
                                    <Ticket className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                                </span>
                                <p className="mt-3 text-sm font-semibold text-ink">No active gate passes</p>
                                <p className="mt-1 text-xs text-ink-muted">
                                    Active visitor access codes for {lease.unit_title} will show up here with arrival and expiry times.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {gatePasses.map((pass) => (
                                    <div
                                        key={pass.id}
                                        className="rounded-xl border border-line bg-surface-muted/40 p-4 transition-colors hover:bg-surface-muted/70"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-ink">
                                                    {pass.visitor_name}
                                                </p>
                                                <p className="mt-0.5 text-xs text-ink-muted">
                                                    Arrives {pass.expected_arrival}
                                                </p>
                                            </div>
                                            <span className="shrink-0 rounded-lg border border-brass/30 bg-brass/10 px-2.5 py-1 font-mono text-xs font-semibold text-brass">
                                                {pass.access_code}
                                            </span>
                                        </div>

                                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5 text-xs text-ink-muted">
                                            <span>
                                                Expires {pass.expires_at}
                                                {pass.vehicle_plate ? ` · ${pass.vehicle_plate}` : ''}
                                            </span>
                                            <span
                                                className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${getStatusTone(
                                                    pass.status
                                                )}`}
                                            >
                                                {pass.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}
