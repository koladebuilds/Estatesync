import React from 'react';
import { ArrowRight } from 'lucide-react';

const steps = [
    {
        number: '01',
        title: 'Add Estates & Units',
        description:
            'Configure your estates, blocks, unit types, and standard rent schedules in a few minutes.',
    },
    {
        number: '02',
        title: 'Onboard Tenants & Leases',
        description:
            'Assign residents to units, log lease start and renewal dates, and keep documents organized.',
    },
    {
        number: '03',
        title: 'Track & Collect Rent',
        description:
            'Issue Naira invoices, record verified payments, and spot overdue balances before they pile up.',
    },
    {
        number: '04',
        title: 'Run Gate & Facility Ops',
        description:
            'Verify visitor access codes at the gate and route maintenance requests to technicians fast.',
    },
];

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="scroll-mt-24 py-24 bg-slate-50 border-b border-slate-200/80"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-14">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
                        How It Works
                    </p>
                    <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                        From onboarding to daily estate control in four steps
                    </h2>
                    <p className="mt-4 text-base text-slate-600 leading-relaxed">
                        A structured workflow designed to get property managers and security desks running on day one.
                    </p>
                </div>

                <div className="relative">
                    <div
                        aria-hidden="true"
                        className="hidden lg:block absolute top-11 left-12 right-12 h-px bg-slate-200"
                    />

                    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map((step, index) => (
                            <li
                                key={step.number}
                                className="relative rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-sm font-bold text-emerald-400 tabular-nums shadow-sm">
                                            {step.number}
                                        </span>
                                        {index < steps.length - 1 && (
                                            <ArrowRight
                                                className="hidden lg:block h-4 w-4 text-slate-300"
                                                strokeWidth={1.75}
                                                aria-hidden="true"
                                            />
                                        )}
                                    </div>

                                    <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-950">
                                        {step.title}
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
