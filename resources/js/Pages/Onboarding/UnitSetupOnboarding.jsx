import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { ArrowRight, Building2, CornerDownRight, DoorOpen, Loader2 } from 'lucide-react';
import InputError from '@/Components/InputError';
import OnboardingLayout from '@/Components/Onboarding/OnboardingLayout';
import { getInputClasses } from '@/utils/formStyles';

export default function UnitSetupOnboarding({ activeEstate }) {
    const { lookups } = usePage().props;
    const unitTypes = lookups?.unit_types ?? [];
    const firstBlock = activeEstate?.blocks?.[0];

    const { data, setData, post, processing, errors } = useForm({
        estate_id: activeEstate.id,
        block_id: firstBlock ? firstBlock.id : '',
        unit_type_id: '',
        title: '',
        bedrooms: '',
        bathrooms: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/units', { preserveScroll: true });
    };

    const existingBlocksCount = activeEstate?.blocks_count ?? 0;
    const existingUnitsCount = activeEstate?.units_count ?? 0;
    const selectedUnitType = unitTypes.find(
        (item) => String(item.id) === String(data.unit_type_id)
    );

    const trimmedTitle = data.title.trim();
    const previewTitle = trimmedTitle || 'Flat 101';
    const previewTypeName = selectedUnitType?.name || 'Unit category';
    const hasUnitDraft = Boolean(trimmedTitle || selectedUnitType);
    const projectedUnitsCount = existingUnitsCount + (hasUnitDraft ? 1 : 0);
    const isReady = Boolean(trimmedTitle && selectedUnitType);

    const bedsDisplay = data.bedrooms !== '' ? `${data.bedrooms} BD` : '— BD';
    const bathsDisplay = data.bathrooms !== '' ? `${data.bathrooms} BA` : '— BA';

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
                            {existingBlocksCount} {existingBlocksCount === 1 ? 'Block' : 'Blocks'} &middot;{' '}
                            {projectedUnitsCount} {projectedUnitsCount === 1 ? 'Unit' : 'Units'}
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
                    {isReady ? 'Ready to Launch' : 'Draft Workspace'}
                </span>
            </div>

            <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[11px] text-ink-muted truncate">
                        {firstBlock?.name || 'Primary Block'}
                    </span>
                    <span className="font-mono text-[11px] text-brass tabular-nums flex-shrink-0">
                        {bedsDisplay} &middot; {bathsDisplay}
                    </span>
                </div>

                <div className="rounded-xl bg-surface-muted/70 border border-line px-3.5 py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <CornerDownRight
                            className="h-4 w-4 text-brass flex-shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                        <DoorOpen
                            className="h-4 w-4 text-ink-muted flex-shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                        <div className="min-w-0">
                            <p
                                className={`text-sm font-semibold truncate ${
                                    trimmedTitle ? 'text-ink' : 'text-ink-muted'
                                }`}
                            >
                                {previewTitle}
                            </p>
                            <p className="font-mono text-[11px] text-ink-muted truncate">
                                {previewTypeName}
                            </p>
                        </div>
                    </div>

                    <span className="rounded-full bg-surface border border-line px-2 py-0.5 font-mono text-[10px] font-medium text-ink-muted flex-shrink-0">
                        Vacant
                    </span>
                </div>
            </div>
        </div>
    );

    return (
        <OnboardingLayout
            title="Add First Unit"
            currentStep={3}
            preview={previewCard}
        >
            <div className="w-full">
                <div className="mb-7">
                    <p className="text-xs font-mono font-semibold uppercase tracking-widest text-brass">
                        Step 03 &middot; Final Step
                    </p>
                    <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                        Add a unit to {firstBlock?.name || 'your block'}.
                    </h1>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                        Register your first lettable unit inside this block to unlock your live estate dashboard.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label
                            htmlFor="unit-target-block"
                            className="block text-xs font-semibold text-ink mb-1.5"
                        >
                            Target block
                        </label>
                        <input
                            id="unit-target-block"
                            type="text"
                            disabled
                            value={firstBlock?.name || ''}
                            className={getInputClasses(false)}
                        />
                        <InputError message={errors.block_id} className="mt-1.5" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="unit-type"
                                className="block text-xs font-semibold text-ink mb-1.5"
                            >
                                Unit type
                            </label>
                            <select
                                id="unit-type"
                                name="unit_type_id"
                                value={data.unit_type_id}
                                onChange={(e) => setData('unit_type_id', e.target.value)}
                                disabled={processing}
                                aria-invalid={Boolean(errors.unit_type_id)}
                                className={getInputClasses(Boolean(errors.unit_type_id))}
                            >
                                <option value="" className="bg-surface text-ink">
                                    Select a category...
                                </option>
                                {unitTypes.map((type) => (
                                    <option
                                        key={type.id}
                                        value={type.id}
                                        className="bg-surface text-ink"
                                    >
                                        {type.name}
                                    </option>
                                ))}
                            </select>
                            <InputError message={errors.unit_type_id} className="mt-1.5" />
                        </div>

                        <div>
                            <label
                                htmlFor="unit-title"
                                className="block text-xs font-semibold text-ink mb-1.5"
                            >
                                Unit number / name
                            </label>
                            <input
                                id="unit-title"
                                name="title"
                                type="text"
                                autoFocus
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="e.g., Flat 101, Shop B"
                                disabled={processing}
                                aria-invalid={Boolean(errors.title)}
                                className={getInputClasses(Boolean(errors.title))}
                            />
                            <InputError message={errors.title} className="mt-1.5" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="unit-bedrooms"
                                className="block text-xs font-semibold text-ink mb-1.5"
                            >
                                Bedrooms
                            </label>
                            <input
                                id="unit-bedrooms"
                                name="bedrooms"
                                type="number"
                                min="0"
                                value={data.bedrooms}
                                onChange={(e) => setData('bedrooms', e.target.value)}
                                placeholder="0 for shops/offices"
                                disabled={processing}
                                aria-invalid={Boolean(errors.bedrooms)}
                                className={getInputClasses(Boolean(errors.bedrooms))}
                            />
                            <InputError message={errors.bedrooms} className="mt-1.5" />
                        </div>

                        <div>
                            <label
                                htmlFor="unit-bathrooms"
                                className="block text-xs font-semibold text-ink mb-1.5"
                            >
                                Bathrooms
                            </label>
                            <input
                                id="unit-bathrooms"
                                name="bathrooms"
                                type="number"
                                min="0"
                                value={data.bathrooms}
                                onChange={(e) => setData('bathrooms', e.target.value)}
                                placeholder="0 for shops/offices"
                                disabled={processing}
                                aria-invalid={Boolean(errors.bathrooms)}
                                className={getInputClasses(Boolean(errors.bathrooms))}
                            />
                            <InputError message={errors.bathrooms} className="mt-1.5" />
                        </div>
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
                            <span>
                                {processing ? 'Saving Unit...' : 'Finish Setup & Go to Dashboard'}
                            </span>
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
