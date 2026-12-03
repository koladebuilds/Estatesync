import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Building2, CheckCircle2, MapPin, Send } from 'lucide-react';

const productLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Live Overview', href: '#overview' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Pricing', href: '#pricing' },
];

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribedEmail, setSubscribedEmail] = useState('');
    const [error, setError] = useState('');

    function handleNewsletterSubmit(e) {
        e.preventDefault();
        const trimmed = email.trim();

        if (!trimmed || !trimmed.includes('@')) {
            setError('Enter a valid work or personal email address.');
            return;
        }

        setError('');
        setSubscribedEmail(trimmed);
        setEmail('');
    }

    return (
        <footer
            className="bg-canvas border-t border-line"
            aria-labelledby="footer-heading"
        >
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4 space-y-5">
                        <a
                            href="#top"
                            className="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-anchor text-brass shadow-sm ring-1 ring-brass/25">
                                <Building2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                            </span>
                            <span className="text-lg font-bold tracking-tight text-ink">
                                EstateSync
                            </span>
                        </a>

                        <p className="text-sm text-ink-muted leading-relaxed max-w-xs">
                            Modern estate management software for Naira rent tracking, visitor gate control, and facility maintenance.
                        </p>

                        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                            <MapPin className="h-3.5 w-3.5 text-brass" strokeWidth={1.75} aria-hidden="true" />
                            Built for Nigerian Estates & Property Teams
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 lg:col-span-4">
                        <div>
                            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-ink">
                                Product
                            </h3>
                            <ul role="list" className="mt-4 space-y-3">
                                {productLinks.map((item) => (
                                    <li key={item.name}>
                                        <a
                                            href={item.href}
                                            className="text-sm text-ink-muted hover:text-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                                        >
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-ink">
                                Account
                            </h3>
                            <ul role="list" className="mt-4 space-y-3">
                                <li>
                                    <Link
                                        href={route('login')}
                                        className="text-sm text-ink-muted hover:text-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                                    >
                                        Log in
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={route('register')}
                                        className="text-sm text-ink-muted hover:text-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                                    >
                                        Start Free Trial
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-4">
                        <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-ink">
                            Product Updates
                        </h3>
                        <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                            Receive release notes and practical estate management guides.
                        </p>

                        {subscribedEmail ? (
                            <div
                                role="status"
                                className="mt-4 rounded-xl bg-signal/10 border border-signal/25 px-4 py-3 text-xs flex items-start gap-2.5"
                            >
                                <CheckCircle2
                                    className="h-4 w-4 text-signal flex-shrink-0 mt-0.5"
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                />
                                <div>
                                    <p className="font-semibold text-ink">
                                        Subscribed to EstateSync updates
                                    </p>
                                    <p className="mt-0.5 text-ink-muted">
                                        We will send release notes to {subscribedEmail}.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleNewsletterSubmit}
                                noValidate
                                className="mt-4 space-y-2"
                            >
                                <label
                                    htmlFor="footer-newsletter-email"
                                    className="block text-xs font-medium text-ink"
                                >
                                    Email address
                                </label>
                                <div className="flex flex-col sm:flex-row gap-2.5">
                                    <input
                                        id="footer-newsletter-email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            if (error) {
                                                setError('');
                                            }
                                        }}
                                        placeholder="manager@estate.ng"
                                        aria-invalid={Boolean(error)}
                                        aria-describedby={error ? 'footer-newsletter-error' : undefined}
                                        className="block w-full flex-1 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                                    />
                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-ink shadow-sm hover:bg-brand-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas flex-shrink-0"
                                    >
                                        <span>Subscribe</span>
                                        <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                    </button>
                                </div>
                                {error && (
                                    <p
                                        id="footer-newsletter-error"
                                        role="alert"
                                        className="text-xs font-medium text-rose-600 dark:text-rose-400"
                                    >
                                        {error}
                                    </p>
                                )}
                            </form>
                        )}
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
                    <p>&copy; {new Date().getFullYear()} EstateSync. All rights reserved.</p>
                    <p className="tabular-nums">All pricing displayed in Nigerian Naira (₦).</p>
                </div>
            </div>
        </footer>
    );
}
