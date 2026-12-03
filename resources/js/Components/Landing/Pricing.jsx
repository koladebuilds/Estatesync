import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, Check } from 'lucide-react';

const tiers = [
    {
        name: 'Starter',
        monthlyPrice: 9900,
        description: 'For independent landlords and smaller residential blocks getting organized.',
        features: [
            'Up to 20 units',
            'Tenant & lease directory',
            'Naira rent invoicing & tracking',
            'Maintenance ticket logging',
        ],
        isPopular: false,
    },
    {
        name: 'Professional',
        monthlyPrice: 24900,
        description: 'For growing estates needing rent automation, gate security, and reporting.',
        features: [
            'Up to 100 units',
            'Everything in Starter',
            'Digital gate pass & visitor verification',
            'Monthly financial & arrears reports',
            'Priority support',
        ],
        isPopular: true,
    },
    {
        name: 'Enterprise',
        monthlyPrice: 49900,
        description: 'For multi-estate portfolios, developers, and facility management teams.',
        features: [
            'Unlimited units & estates',
            'Everything in Professional',
            'Multi-block portfolio analytics',
            'Role-based staff permissions',
            'Dedicated onboarding support',
        ],
        isPopular: false,
    },
];

function formatNaira(amount) {
    return `₦${amount.toLocaleString('en-NG')}`;
}

export default function Pricing() {
    const [billingCycle, setBillingCycle] = useState('monthly');
    const isAnnual = billingCycle === 'annual';

    return (
        <section
            id="pricing"
            className="scroll-mt-24 py-24 bg-white"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                    <div className="max-w-2xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
                            Pricing
                        </p>
                        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                            Transparent Naira pricing that scales with your units
                        </h2>
                        <p className="mt-4 text-base text-slate-600 leading-relaxed">
                            Every plan starts with a 14-day free trial. Switch plans or cancel anytime.
                        </p>
                    </div>

                    <div
                        role="group"
                        aria-label="Billing cycle"
                        className="inline-flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200/80 self-start md:self-auto"
                    >
                        <button
                            type="button"
                            onClick={() => setBillingCycle('monthly')}
                            aria-pressed={!isAnnual}
                            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                                !isAnnual
                                    ? 'bg-slate-950 text-white shadow-sm'
                                    : 'text-slate-600 hover:text-slate-950'
                            }`}
                        >
                            Monthly
                        </button>
                        <button
                            type="button"
                            onClick={() => setBillingCycle('annual')}
                            aria-pressed={isAnnual}
                            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                                isAnnual
                                    ? 'bg-slate-950 text-white shadow-sm'
                                    : 'text-slate-600 hover:text-slate-950'
                            }`}
                        >
                            <span>Annual</span>
                            <span
                                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                                    isAnnual
                                        ? 'bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30'
                                        : 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20'
                                }`}
                            >
                                Save 20%
                            </span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                    {tiers.map((tier) => {
                        const displayMonthly = isAnnual
                            ? Math.round(tier.monthlyPrice * 0.8)
                            : tier.monthlyPrice;
                        const annualTotal = displayMonthly * 12;

                        return (
                            <div
                                key={tier.name}
                                className={`relative rounded-2xl p-8 flex flex-col transition-colors ${
                                    tier.isPopular
                                        ? 'bg-slate-950 text-white border border-slate-800 shadow-lg'
                                        : 'bg-white text-slate-950 border border-slate-200/80 shadow-sm'
                                }`}
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <h3
                                        className={`text-lg font-bold tracking-tight ${
                                            tier.isPopular ? 'text-white' : 'text-slate-950'
                                        }`}
                                    >
                                        {tier.name}
                                    </h3>
                                    {tier.isPopular && (
                                        <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400 ring-1 ring-emerald-500/30">
                                            Most Popular
                                        </span>
                                    )}
                                </div>

                                <p
                                    className={`mt-3 text-sm leading-relaxed ${
                                        tier.isPopular ? 'text-slate-300' : 'text-slate-600'
                                    }`}
                                >
                                    {tier.description}
                                </p>

                                <div
                                    className={`mt-6 pb-6 border-b ${
                                        tier.isPopular ? 'border-white/10' : 'border-slate-200/80'
                                    }`}
                                >
                                    <div className="flex items-baseline gap-1.5">
                                        <span
                                            className={`text-4xl font-bold tracking-tight tabular-nums ${
                                                tier.isPopular ? 'text-white' : 'text-slate-950'
                                            }`}
                                        >
                                            {formatNaira(displayMonthly)}
                                        </span>
                                        <span
                                            className={`text-sm font-medium ${
                                                tier.isPopular ? 'text-slate-400' : 'text-slate-500'
                                            }`}
                                        >
                                            /month
                                        </span>
                                    </div>
                                    <p
                                        className={`mt-1.5 text-xs tabular-nums ${
                                            tier.isPopular ? 'text-emerald-400' : 'text-slate-500'
                                        }`}
                                    >
                                        {isAnnual
                                            ? `Billed ${formatNaira(annualTotal)} annually`
                                            : 'Billed monthly · Save 20% annually'}
                                    </p>
                                </div>

                                <ul className="mt-6 flex-1 space-y-3.5">
                                    {tier.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className={`flex items-start gap-3 text-sm ${
                                                tier.isPopular ? 'text-slate-200' : 'text-slate-700'
                                            }`}
                                        >
                                            <Check
                                                className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                                                    tier.isPopular
                                                        ? 'text-emerald-400'
                                                        : 'text-emerald-600'
                                                }`}
                                                strokeWidth={2}
                                                aria-hidden="true"
                                            />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href={route('register')}
                                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                                        tier.isPopular
                                            ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 focus-visible:ring-offset-slate-950'
                                            : 'bg-slate-950 text-white hover:bg-emerald-600'
                                    }`}
                                >
                                    Start 14-Day Free Trial
                                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                </Link>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
