import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';
import InputError from '@/Components/InputError';
import { GoogleIcon } from '@/Components/Icons';
import { getInputClasses } from '@/utils/formStyles';

export default function LoginForm({
    data,
    setData,
    submit,
    errors,
    processing,
    status,
    canResetPassword = true,
}) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="w-full">
            <div className="mb-7">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                    Welcome back
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                    Enter your credentials to access your estate workspace.
                </p>
            </div>

            {status && (
                <div
                    role="status"
                    className="mb-6 flex items-center gap-2.5 rounded-xl bg-signal/10 px-4 py-3 text-xs font-medium text-signal ring-1 ring-inset ring-signal/25"
                >
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{status}</span>
                </div>
            )}

            {errors.google && (
                <div
                    role="alert"
                    className="mb-6 flex items-center gap-2.5 rounded-xl bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400 ring-1 ring-inset ring-rose-500/20"
                >
                    <AlertCircle className="h-4 w-4 flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{errors.google}</span>
                </div>
            )}

            <a
                href={route('auth.google')}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink shadow-sm hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
                <GoogleIcon className="h-4 w-4" />
                <span>Continue with Google</span>
            </a>

            <div className="relative my-6 flex items-center">
                <div className="flex-grow border-t border-line" />
                <span className="mx-3 flex-shrink-0 bg-canvas px-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    or continue with email
                </span>
                <div className="flex-grow border-t border-line" />
            </div>

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <label
                        htmlFor="login-email"
                        className="block text-xs font-semibold text-ink mb-1.5"
                    >
                        Email address
                    </label>
                    <input
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="manager@estate.ng"
                        disabled={processing}
                        aria-invalid={Boolean(errors.email)}
                        className={getInputClasses(Boolean(errors.email))}
                        required
                    />
                    <InputError message={errors.email} className="mt-1.5" />
                </div>

                <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label
                            htmlFor="login-password"
                            className="block text-xs font-semibold text-ink"
                        >
                            Password
                        </label>
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-xs font-semibold text-ink-muted hover:text-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                            >
                                Forgot password?
                            </Link>
                        )}
                    </div>
                    <div className="relative">
                        <input
                            id="login-password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Enter your password"
                            disabled={processing}
                            aria-invalid={Boolean(errors.password)}
                            className={getInputClasses(Boolean(errors.password), 'pr-11')}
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
                    <InputError message={errors.password} className="mt-1.5" />
                </div>

                <div className="flex items-center">
                    <input
                        id="login-remember"
                        name="remember"
                        type="checkbox"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                        disabled={processing}
                        className="h-4 w-4 rounded border-line bg-surface text-brand focus:ring-2 focus:ring-brand/25 focus:ring-offset-0 cursor-pointer [color-scheme:light] dark:[color-scheme:dark]"
                    />
                    <label
                        htmlFor="login-remember"
                        className="ml-2.5 text-sm text-ink-muted cursor-pointer select-none"
                    >
                        Keep me signed in on this device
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
                    <span>{processing ? 'Signing in...' : 'Sign in'}</span>
                </button>
            </form>
        </div>
    );
}
