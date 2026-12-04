import React from 'react';
import { useForm } from '@inertiajs/react';
import { ArrowRight, Building, Building2, CornerDownRight, Loader2 } from 'lucide-react';
import InputError from '@/Components/InputError';
import OnboardingLayout from '@/Components/Onboarding/OnboardingLayout';
import { getInputClasses } from '@/utils/formStyles';

export default function BlockSetupOnboarding({ activeEstate }) {
    const { data, setData, post, processing, errors } = useForm({
        estate_id: activeEstate.id,
        name: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/blocks', {
            preserveScroll: true,
        });
    };

    const existingBlocksCount = activeEstate?.blocks_count ?? 0;
    const existingUnitsCount = activeEstate?.units_count ?? 0;
    const trimmedName = data.name.trim();
    const previewBlockName = trimmedName || 'Block A';
    const projectedBlocksCount = existingBlocksCount + (trimmedName ? 1 : 0);
    const isReady = Boolean(trimmedName);

    const previewCard = (
        <div className="rounded-2xl bg-surface border border-line p-5 xl:p-6 shadow-sm dark:shadow-none">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-line">
                <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-surface-muted border border-line text-brass">
                        <Building2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                        <p className="text-sm font-bold tracking-tight text-ink truncate">
                            {activeEstate?.name || 'Estate Workspace'}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-ink-muted tabular-nums">
                            {projectedBlocksCount} {projectedBlocksCount === 1 ? 'Block' : 'Blocks'} &middot;{' '}
                            {existingUnitsCount} {existingUnitsCount === 1 ? 'Unit' : 'Units'}
                        </p>
                    </div>
                </div>

                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ring-1 ring-inset flex-shrink-0 ${
                        isReady
                            ? 'bg-signal/10 text-signal ring-signal/25'
                            : 'bg-brass/10 text-brass ring-brass/25'
                    }`}
                >
                    <span
                        className={`h-1.5 w-1.5 rounded-full ${
                            isReady ? 'bg-signal' : 'bg-brass'
                        }`}
                        aria-hidden="true"
                    />
                    {isReady ? 'Ready to Save' : 'Draft Workspace'}
                </span>
            </div>

            <div className="mt-4 space-y-2.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    Property Hierarchy
                </p>

                <div className="rounded-xl bg-surface-muted/70 border border-line px-3.5 py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <CornerDownRight
                            className="h-4 w-4 text-brass flex-shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                        <Building
                            className="h-4 w-4 text-ink-muted flex-shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                        <span
                            className={`text-sm font-semibold truncate ${
                                trimmedName ? 'text-ink' : 'text-ink-muted'
                            }`}
                        >
                            {previewBlockName}
                        </span>
                    </div>

                    <span className="font-mono text-[11px] text-brass tabular-nums flex-shrink-0">
                        BLK-01
                    </span>
                </div>
            </div>
        </div>
    );

    return (
        <OnboardingLayout
            title="Configure Property"
            currentStep={2}
            preview={previewCard}
        >
            <div className="w-full">
                <div className="mb-8">
                    <p className="text-xs font-mono font-semibold uppercase tracking-widest text-brass">
                        Step 02 &middot; Physical Structure
                    </p>
                    <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                        Configure {activeEstate?.name}.
                    </h1>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                        Every estate needs at least one physical structure. Add your first block or building now—you can add more later.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="block-name"
                            className="block text-xs font-semibold text-ink mb-1.5"
                        >
                            Block / Building name
                        </label>
                        <input
                            id="block-name"
                            name="name"
                            type="text"
                            autoFocus
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="e.g., Block A, Main Tower, or Duplex 1"
                            disabled={processing}
                            aria-invalid={Boolean(errors.name)}
                            className={getInputClasses(Boolean(errors.name))}
                        />
                        <InputError message={errors.name} className="mt-1.5" />
                        <InputError message={errors.estate_id} className="mt-1.5" />
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-brand-ink shadow-sm hover:bg-brand-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                        >
                            {processing && (
                                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} aria-hidden="true" />
                            )}
                            <span>{processing ? 'Saving Block...' : 'Save Block & Continue'}</span>
                            {!processing && (
                                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </OnboardingLayout>
    );
}
