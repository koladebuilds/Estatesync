import React, { useState } from 'react';
import { AlertCircle, Building2, Eye, EyeOff, Loader2, User } from 'lucide-react';
import InputError from '@/Components/InputError';
import { GoogleIcon } from '@/Components/Icons';
import { getInputClasses } from '@/utils/formStyles';

const accountTypes = [
    {
        value: 'individual',
        label: 'Individual',
        description: 'For landlords or solo property owners',
        icon: User,
    },
    {
        value: 'company',
        label: 'Company / Agency',
        description: 'For estate management teams & firms',
        icon: Building2,
    },
];

export default function RegisterForm({ data, setData, submit, errors, processing }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="w-full">
            <div className="mb-5">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                    Create your account
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                    Start your 14-day free trial. No credit card required.
                </p>
            </div>

            {errors.google && (
                <div
                    role="alert"
                    className="mb-4 flex items-center gap-2.5 rounded-xl bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400 ring-1 ring-inset ring-rose-500/20"
                >
                    <AlertCircle className="h-4 w-4 flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{errors.google}</span>
                </div>
            )}

            <a
                href={route('auth.google')}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink shadow-sm hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
                <GoogleIcon className="h-4 w-4" />
                <span>Sign up with Google</span>
            </a>

            <div className="relative my-4 flex items-center">
                <div className="flex-grow border-t border-line" />
                <span className="mx-3 flex-shrink-0 bg-canvas px-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    or register with email
                </span>
                <div className="flex-grow border-t border-line" />
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label
                            htmlFor="register-first-name"
                            className="block text-xs font-semibold text-ink mb-1.5"
                        >
                            First name
                        </label>
                        <input
                            id="register-first-name"
                            name="first_name"
                            type="text"
                            autoComplete="given-name"
                            value={data.first_name}
                            onChange={(e) => setData('first_name', e.target.value)}
                            placeholder="Chinedu"
                            disabled={processing}
                            aria-invalid={Boolean(errors.first_name)}
                            className={getInputClasses(Boolean(errors.first_name), '!py-2.5')}
                            required
                        />
                        <InputError message={errors.first_name} className="mt-1.5" />
                    </div>

                    <div>
                        <label
                            htmlFor="register-last-name"
                            className="block text-xs font-semibold text-ink mb-1.5"
                        >
                            Last name
                        </label>
                        <input
                            id="register-last-name"
                            name="last_name"
                            type="text"
                            autoComplete="family-name"
                            value={data.last_name}
                            onChange={(e) => setData('last_name', e.target.value)}
                            placeholder="Okafor"
                            disabled={processing}
                            aria-invalid={Boolean(errors.last_name)}
                            className={getInputClasses(Boolean(errors.last_name), '!py-2.5')}
                            required
                        />
                        <InputError message={errors.last_name} className="mt-1.5" />
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="register-email"
                        className="block text-xs font-semibold text-ink mb-1.5"
                    >
                        Work email
                    </label>
                    <input
                        id="register-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="manager@estate.ng"
                        disabled={processing}
                        aria-invalid={Boolean(errors.email)}
                        className={getInputClasses(Boolean(errors.email), '!py-2.5')}
                        required
                    />
                    <InputError message={errors.email} className="mt-1.5" />
                </div>

                <div>
                    <label
                        htmlFor="register-password"
                        className="block text-xs font-semibold text-ink mb-1.5"
                    >
                        Password
                    </label>
                    <div className="relative">
                        <input
                            id="register-password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Create a strong password"
                            disabled={processing}
                            aria-invalid={Boolean(errors.password)}
                            className={getInputClasses(Boolean(errors.password), '!py-2.5 pr-11')}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((visible) => !visible)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute inset-y-0 right-0 flex items-center justify-center px-3.5 text-ink-muted hover:text-ink transition-colors rounded-r-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
                        >
                            {showPassword ? (
                                <EyeOff className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            ) : (
                                <Eye className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            )}
                        </button>
                    </div>
                    <p className="mt-1.5 text-xs text-ink-muted">
                        Use 8+ characters with letters, numbers, and symbols.
                    </p>
                    <InputError message={errors.password} className="mt-1.5" />
                </div>

                <div>
                    <label
                        htmlFor="register-password-confirmation"
                        className="block text-xs font-semibold text-ink mb-1.5"
                    >
                        Confirm password
                    </label>
                    <div className="relative">
                        <input
                            id="register-password-confirmation"
                            name="password_confirmation"
                            type={showConfirmPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            placeholder="Re-enter your password"
                            disabled={processing}
                            aria-invalid={Boolean(errors.password_confirmation)}
                            className={getInputClasses(Boolean(errors.password_confirmation), '!py-2.5 pr-11')}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword((visible) => !visible)}
                            aria-label={
                                showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                            }
                            className="absolute inset-y-0 right-0 flex items-center justify-center px-3.5 text-ink-muted hover:text-ink transition-colors rounded-r-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
                        >
                            {showConfirmPassword ? (
                                <EyeOff className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            ) : (
                                <Eye className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            )}
                        </button>
                    </div>
                    <InputError message={errors.password_confirmation} className="mt-1.5" />
                </div>

                <fieldset>
                    <legend className="block text-xs font-semibold text-ink mb-2">
                        Account type
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                        {accountTypes.map((option) => {
                            const Icon = option.icon;
                            const isSelected = data.account_type === option.value;
                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setData('account_type', option.value)}
                                    disabled={processing}
                                    aria-pressed={isSelected}
                                    className={`rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                                        isSelected
                                            ? 'border-ink bg-surface-muted/70 ring-1 ring-ink/15'
                                            : 'border-line bg-surface hover:bg-surface-muted/40'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <Icon
                                            className={`h-4 w-4 ${
                                                isSelected ? 'text-brass' : 'text-ink-muted'
                                            }`}
                                            strokeWidth={1.75}
                                            aria-hidden="true"
                                        />
                                        <span
                                            className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                                isSelected ? 'border-ink' : 'border-line'
                                            }`}
                                        >
                                            {isSelected && (
                                                <span className="h-2 w-2 rounded-full bg-brass" />
                                            )}
                                        </span>
                                    </div>
                                    <p className="mt-2.5 text-xs font-semibold text-ink">
                                        {option.label}
                                    </p>
                                    <p className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                                        {option.description}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                    <InputError message={errors.account_type} className="mt-1.5" />
                </fieldset>

                <div className="flex items-start pt-1">
                    <input
                        id="register-terms"
                        name="terms"
                        type="checkbox"
                        disabled={processing}
                        required
                        className="mt-0.5 h-4 w-4 rounded border-line bg-surface text-brand focus:ring-2 focus:ring-brand/25 focus:ring-offset-0 cursor-pointer [color-scheme:light] dark:[color-scheme:dark]"
                    />
                    <label
                        htmlFor="register-terms"
                        className="ml-2.5 text-xs leading-relaxed text-ink-muted cursor-pointer select-none"
                    >
                        I agree to the{' '}
                        <span className="font-medium text-ink">Terms of Service</span> and{' '}
                        <span className="font-medium text-ink">Privacy Policy</span>.
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-brand-ink shadow-sm hover:bg-brand-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                    {processing && (
                        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} aria-hidden="true" />
                    )}
                    <span>{processing ? 'Creating account...' : 'Create Account'}</span>
                </button>
            </form>
        </div>
    );
}
