export function formatNaira(amount) {
    const numeric = Number(amount ?? 0);
    if (!Number.isFinite(numeric)) {
        return '₦0';
    }

    return `₦${Math.round(numeric).toLocaleString('en-NG')}`;
}

export function getStatusTone(status) {
    const normalized = String(status ?? '').toLowerCase();

    if (['paid', 'completed', 'successful', 'success', 'verified', 'active', 'occupied', 'approved', 'resolved'].includes(normalized)) {
        return 'bg-signal/10 text-signal ring-1 ring-inset ring-signal/25';
    }

    if (['overdue', 'failed', 'urgent', 'critical', 'high', 'revoked', 'cancelled'].includes(normalized)) {
        return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 ring-1 ring-inset ring-rose-500/25';
    }

    if (['pending', 'due', 'in progress', 'open', 'maintenance', 'medium'].includes(normalized)) {
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/25';
    }

    return 'bg-surface-muted text-ink-muted ring-1 ring-inset ring-line';
}
