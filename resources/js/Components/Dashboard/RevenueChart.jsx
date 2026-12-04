import React from 'react';
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import { formatNaira } from '@/utils/formatters';

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload?.length) {
        return null;
    }

    return (
        <div className="rounded-xl border border-line bg-surface px-3.5 py-2.5 shadow-sm">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">{label}</p>
            <p className="mt-1 text-sm font-bold text-ink tabular-nums">
                {formatNaira(payload[0].value)}
            </p>
        </div>
    );
}

export default function RevenueChart({ data = [] }) {
    const hasCollections = data.some((point) => Number(point.amount) > 0);
    const totalSixMonths = data.reduce((sum, point) => sum + Number(point.amount ?? 0), 0);

    return (
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-sm dark:shadow-none">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                        Collections Trend
                    </p>
                    <h2 className="mt-1 text-base font-bold text-ink">
                        Monthly Rent Collected
                    </h2>
                </div>

                <div className="text-left sm:text-right">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        Last 6 Months
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-ink tabular-nums">
                        {formatNaira(totalSixMonths)}
                    </p>
                </div>
            </div>

            {!hasCollections ? (
                <div className="flex h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface-muted/40 px-6 text-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-brass">
                        <BarChart3 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-ink">No collections recorded yet</p>
                    <p className="mt-1 max-w-sm text-xs leading-relaxed text-ink-muted">
                        Recorded rent and service-charge payments for this estate will populate your 6-month trend here automatically.
                    </p>
                </div>
            ) : (
                <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="estateSyncCollectionsFill" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="rgb(var(--color-brass))" stopOpacity={0.28} />
                                    <stop offset="95%" stopColor="rgb(var(--color-brass))" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="rgb(var(--color-line))"
                            />
                            <XAxis
                                dataKey="month"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'rgb(var(--color-ink-muted))', fontSize: 12 }}
                                dy={8}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                width={64}
                                tick={{ fill: 'rgb(var(--color-ink-muted))', fontSize: 11 }}
                                tickFormatter={(value) => {
                                    if (value >= 1_000_000) {
                                        return `₦${(value / 1_000_000).toFixed(1)}M`;
                                    }
                                    if (value >= 1_000) {
                                        return `₦${Math.round(value / 1_000)}k`;
                                    }
                                    return `₦${value}`;
                                }}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="monotone"
                                dataKey="amount"
                                stroke="rgb(var(--color-brass))"
                                strokeWidth={2.5}
                                fillOpacity={1}
                                fill="url(#estateSyncCollectionsFill)"
                                activeDot={{
                                    r: 5,
                                    strokeWidth: 2,
                                    stroke: 'rgb(var(--color-surface))',
                                    fill: 'rgb(var(--color-brass))',
                                }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            )}
        </section>
    );
}
