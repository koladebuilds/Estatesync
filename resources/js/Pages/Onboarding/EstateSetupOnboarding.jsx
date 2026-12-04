import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { ArrowRight, Building2, Loader2, MapPin } from 'lucide-react';
import InputError from '@/Components/InputError';
import OnboardingLayout from '@/Components/Onboarding/OnboardingLayout';
import { getInputClasses } from '@/utils/formStyles';

export default function EstateSetupOnboarding() {
    const { auth, lookups } = usePage().props;
    const user = auth?.user;
    const states = lookups?.states ?? [];

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        city: '',
        state_id: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/estates', {
            preserveScroll: true,
        });
    };

    const trimmedName = data.name.trim();
    const trimmedCity = data.city.trim();
    const selectedState = states.find((item) => String(item.id) === String(data.state_id));

    const previewName = trimmedName || 'Lekki Gardens Phase 2';
    const hasCustomLocation = Boolean(trimmedCity || selectedState);
    const previewLocation = hasCustomLocation
        ? [trimmedCity, selectedState?.name].filter(Boolean).join(', ')
        : 'Lekki, Lagos';
    const isReady = Boolean(trimmedName && trimmedCity && selectedState);

    const previewCard = (
        <div className="rounded-2xl bg-surface border border-line p-5 xl:p-6 shadow-sm dark:shadow-none">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-line">
                <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-surface-muted border border-line text-brass">
                        <Building2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                        <p
                            className={`text-sm font-bold tracking-tight truncate ${
                                trimmedName ? 'text-ink' : 'text-ink-muted'
                            }`}
                        >
                            {previewName}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted truncate max-w-full">
                            <MapPin className="h-3 w-3 flex-shrink-0 text-brass" strokeWidth={1.75} aria-hidden="true" />
                            <span className="truncate">{previewLocation}</span>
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

            <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-surface-muted/70 border border-line/80 px-3 py-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Blocks
                    </p>
                    <p className="mt-1 font-mono text-base font-semibold text-ink tabular-nums">
                        0
                    </p>
                </div>
                <div className="rounded-xl bg-surface-muted/70 border border-line/80 px-3 py-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Units
                    </p>
                    <p className="mt-1 font-mono text-base font-semibold text-ink tabular-nums">
                        0
                    </p>
                </div>
                <div className="rounded-xl bg-surface-muted/70 border border-line/80 px-3 py-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Ledger
                    </p>
                    <p className="mt-1 font-mono text-base font-semibold text-ink tabular-nums">
                        NGN
                    </p>
                </div>
            </div>
        </div>
    );

    return (
        <OnboardingLayout
            title="Setup Your Workspace"
            currentStep={1}
            preview={previewCard}
        >
            <div className="w-full">
                <div className="mb-8">
                    <p className="text-xs font-mono font-semibold uppercase tracking-widest text-brass">
                        Step 01 &middot; Estate Profile
                    </p>
                    <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                        Welcome to EstateSync{user?.first_name ? `, ${user.first_name}` : ''}.
                    </h1>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                        Create your overarching estate workspace to start organizing blocks, lettable units, and resident ledgers.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="estate-name"
                            className="block text-xs font-semibold text-ink mb-1.5"
                        >
                            Estate name
                        </label>
                        <input
                            id="estate-name"
                            name="name"
                            type="text"
                            autoFocus
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="e.g., Lekki Gardens Phase 2"
                            disabled={processing}
                            aria-invalid={Boolean(errors.name)}
                            className={getInputClasses(Boolean(errors.name))}
                        />
                        <InputError message={errors.name} className="mt-1.5" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="estate-city"
                                className="block text-xs font-semibold text-ink mb-1.5"
                            >
                                City
                            </label>
                            <input
                                id="estate-city"
                                name="city"
                                type="text"
                                value={data.city}
                                onChange={(e) => setData('city', e.target.value)}
                                placeholder="e.g., Lekki"
                                disabled={processing}
                                aria-invalid={Boolean(errors.city)}
                                className={getInputClasses(Boolean(errors.city))}
                            />
                            <InputError message={errors.city} className="mt-1.5" />
                        </div>

                        <div>
                            <label
                                htmlFor="estate-state"
                                className="block text-xs font-semibold text-ink mb-1.5"
                            >
                                State
                            </label>
                            <select
                                id="estate-state"
                                name="state_id"
                                value={data.state_id}
                                onChange={(e) => setData('state_id', e.target.value)}
                                disabled={processing}
                                aria-invalid={Boolean(errors.state_id)}
                                className={getInputClasses(Boolean(errors.state_id))}
                            >
                                <option value="" className="bg-surface text-ink">
                                    Select state...
                                </option>
                                {states.map((state) => (
                                    <option
                                        key={state.id}
                                        value={state.id}
                                        className="bg-surface text-ink"
                                    >
                                        {state.name}
                                    </option>
                                ))}
                            </select>
                            <InputError message={errors.state_id} className="mt-1.5" />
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
                            <span>{processing ? 'Creating Workspace...' : 'Create Workspace'}</span>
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
