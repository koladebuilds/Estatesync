import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Building2, Moon, Sun } from 'lucide-react';
import { toggleTheme } from '@/utils/theme';

export default function AuthHeader({ mode = 'register' }) {
    const isLoginMode = mode === 'login';
    const [isDark, setIsDark] = useState(
        () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
    );

    const handleToggleTheme = () => {
        setIsDark(toggleTheme());
    };

    return (
        <header className="w-full flex items-center justify-between gap-4">
            <Link
                href="/"
                className="lg:hidden inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-anchor text-brass shadow-sm ring-1 ring-brass/25">
                    <Building2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-bold tracking-tight text-ink">
                    EstateSync
                </span>
            </Link>

            <div className="ml-auto flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-sm">
                    <span className="hidden sm:inline text-ink-muted">
                        {isLoginMode ? 'New to EstateSync?' : 'Already have an account?'}
                    </span>
                    <Link
                        href={isLoginMode ? route('register') : route('login')}
                        className="rounded-lg px-2 py-1 font-semibold text-ink hover:text-brass transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                    >
                        {isLoginMode ? 'Start free trial' : 'Sign in'}
                    </Link>
                </div>

                <button
                    type="button"
                    onClick={handleToggleTheme}
                    aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink-muted hover:bg-surface-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                    {isDark ? (
                        <Sun className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                        <Moon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    )}
                </button>
            </div>
        </header>
    );
}
