import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Building2, Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';

const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Overview', href: '#overview' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
];

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(
        () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
    );
    const { auth } = usePage().props;
    const isAuthenticated = Boolean(auth?.user);

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    function toggleTheme() {
        const nextIsDark = !isDark;
        document.documentElement.classList.toggle('dark', nextIsDark);
        localStorage.setItem('estatesync-theme', nextIsDark ? 'dark' : 'light');
        setIsDark(nextIsDark);
    }

    return (
        <header className="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-md border-b border-line">
            <nav
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
                aria-label="Primary navigation"
            >
                <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
                    <a
                        href="#top"
                        className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-anchor text-brass shadow-sm ring-1 ring-brass/25">
                            <Building2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="text-xl font-bold tracking-tight text-ink">
                            EstateSync
                        </span>
                    </a>

                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-ink-muted hover:text-ink transition-colors rounded-lg px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-muted hover:bg-surface-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                        >
                            {isDark ? (
                                <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            ) : (
                                <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            )}
                        </button>

                        {isAuthenticated ? (
                            <Link
                                href={route('dashboard')}
                                className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-brand-ink shadow-sm hover:bg-brand-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                            >
                                Go to Dashboard
                                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-muted hover:bg-surface-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-brand-ink shadow-sm hover:bg-brand-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                                >
                                    Start Free Trial
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="md:hidden flex items-center gap-2">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            className="inline-flex items-center justify-center rounded-xl border border-line bg-surface p-2 text-ink-muted hover:bg-surface-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                        >
                            {isDark ? (
                                <Sun className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                            ) : (
                                <Moon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen((open) => !open)}
                            aria-expanded={isMobileMenuOpen}
                            aria-controls="mobile-nav-menu"
                            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            className="inline-flex items-center justify-center rounded-xl border border-line bg-surface p-2 text-ink-muted hover:bg-surface-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                            ) : (
                                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>

                {isMobileMenuOpen && (
                    <div
                        id="mobile-nav-menu"
                        className="md:hidden border-t border-line py-4 space-y-4"
                    >
                        <div className="flex flex-col gap-1">
                            {navLinks.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={closeMobileMenu}
                                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-muted hover:bg-surface-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>

                        <div className="pt-3 border-t border-line flex flex-col gap-2.5">
                            {isAuthenticated ? (
                                <Link
                                    href={route('dashboard')}
                                    onClick={closeMobileMenu}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-brand-ink hover:bg-brand-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                                >
                                    Go to Dashboard
                                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        onClick={closeMobileMenu}
                                        className="inline-flex w-full items-center justify-center rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        onClick={closeMobileMenu}
                                        className="inline-flex w-full items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-ink hover:bg-brand-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                                    >
                                        Start Free Trial
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
