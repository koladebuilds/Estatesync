import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    AlertTriangle,
    BarChart3,
    Building2,
    Check,
    CheckCircle2,
    ChevronDown,
    CreditCard,
    Home,
    KeyRound,
    LayoutDashboard,
    LogOut,
    Menu,
    Moon,
    Receipt,
    Settings,
    Sun,
    Ticket,
    Users,
    Wrench,
    X,
} from 'lucide-react';
import { toggleTheme } from '@/utils/theme';

const NAV_ITEMS = [
    { name: 'Dashboard', icon: LayoutDashboard, routeName: 'dashboard', href: '/dashboard', implemented: true },
    { name: 'Properties', icon: Building2, routeName: 'properties.index', href: '/properties', implemented: true },
    { name: 'Users', icon: Users, routeName: 'users.index', href: '/users', implemented: true },
    { name: 'Tenants', icon: Home, href: '/tenants', implemented: false },
    { name: 'Tenancies', icon: KeyRound, href: '/tenancies', implemented: false },
    { name: 'Invoices', icon: Receipt, href: '/invoices', implemented: false },
    { name: 'Payments', icon: CreditCard, href: '/payments', implemented: false },
    { name: 'Gate Passes', icon: Ticket, href: '/gate-passes', implemented: false },
    { name: 'Maintenance', icon: Wrench, href: '/maintenance', implemented: false },
    { name: 'Reports', icon: BarChart3, href: '/reports', implemented: false },
    { name: 'Settings', icon: Settings, href: '/settings', implemented: false },
];

const TENANT_ALLOWED_SET = new Set([
    'Dashboard',
    'Payments',
    'Gate Passes',
    'Maintenance',
    'Settings',
]);

export default function AuthenticatedLayout({ title = 'Dashboard', subtitle = null, actions = null, children }) {
    const { url, props } = usePage();
    const user = props.auth?.user;
    const roleName = user?.role?.name ?? '';
    const allowedMenus = props.auth?.allowed_menus ?? [];
    const activeEstate = props.workspace?.active_estate ?? null;
    const availableEstates = props.workspace?.available_estates ?? [];
    const flash = props.flash ?? {};

    const isManagement = roleName === 'Admin' || roleName === 'Manager';
    const isTenant = roleName === 'Tenant';

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [estateSwitcherOpen, setEstateSwitcherOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [switchingEstateId, setSwitchingEstateId] = useState(null);
    const [dismissedFlash, setDismissedFlash] = useState(null);
    const [isDark, setIsDark] = useState(
        () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
    );

    const visibleNavItems = NAV_ITEMS.filter((item) => {
        if (!allowedMenus.includes(item.name)) {
            return false;
        }
        if (isTenant) {
            return TENANT_ALLOWED_SET.has(item.name);
        }
        return true;
    });

    const initials = `${user?.first_name?.[0] || ''}${user?.last_name?.[0] || ''}`.toUpperCase() || 'ES';
    const fullName = [user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.email || 'Account';

    const activeFlash = flash.success
        ? { type: 'success', message: flash.success, key: `success:${flash.success}` }
        : flash.warning
          ? { type: 'warning', message: flash.warning, key: `warning:${flash.warning}` }
          : flash.error
            ? { type: 'error', message: flash.error, key: `error:${flash.error}` }
            : null;

    const showFlash = activeFlash && dismissedFlash !== activeFlash.key;

    const handleToggleTheme = () => {
        setIsDark(toggleTheme());
    };

    const handleSwitchEstate = (estateId) => {
        if (!isManagement || Number(estateId) === Number(activeEstate?.id)) {
            setEstateSwitcherOpen(false);
            return;
        }

        setSwitchingEstateId(estateId);
        router.post(
            route('estates.switch'),
            { estate_id: estateId },
            {
                preserveScroll: true,
                onFinish: () => {
                    setSwitchingEstateId(null);
                    setEstateSwitcherOpen(false);
                    setMobileMenuOpen(false);
                },
            }
        );
    };

    const renderSidebarBody = (onNavigate = null) => (
        <div className="flex h-full flex-col bg-anchor text-anchor-muted">
            {/* Brand Header */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-anchor-ink/10 px-5">
                <Link
                    href={route('dashboard')}
                    onClick={onNavigate}
                    className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-anchor-ink/10 text-brass ring-1 ring-brass/25">
                        <Building2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-display text-base font-bold tracking-tight text-anchor-ink">
                        EstateSync
                    </span>
                </Link>

                {onNavigate && (
                    <button
                        type="button"
                        onClick={onNavigate}
                        aria-label="Close navigation menu"
                        className="rounded-lg p-1.5 text-anchor-muted hover:bg-anchor-ink/10 hover:text-anchor-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass lg:hidden"
                    >
                        <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                )}
            </div>

            {/* Role-Aware Workspace Context */}
            <div className="border-b border-anchor-ink/10 px-4 py-4">
                {isManagement ? (
                    <div className="relative">
                        <p className="mb-1.5 px-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-anchor-muted">
                            Active Estate
                        </p>

                        {availableEstates.length > 1 ? (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setEstateSwitcherOpen((prev) => !prev)}
                                    className="flex w-full items-center justify-between gap-2 rounded-lg border border-brass/25 bg-anchor-ink/5 px-3 py-2.5 text-left transition-colors hover:bg-anchor-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-anchor-ink">
                                            {activeEstate?.name || 'Select Estate'}
                                        </p>
                                        <p className="mt-0.5 font-mono text-[11px] text-anchor-muted tabular-nums">
                                            {availableEstates.length} estates available
                                        </p>
                                    </div>
                                    <ChevronDown
                                        className={`h-4 w-4 shrink-0 text-brass transition-transform ${
                                            estateSwitcherOpen ? 'rotate-180' : ''
                                        }`}
                                        strokeWidth={1.75}
                                        aria-hidden="true"
                                    />
                                </button>

                                {estateSwitcherOpen && (
                                    <>
                                        <button
                                            type="button"
                                            aria-label="Close estate switcher"
                                            onClick={() => setEstateSwitcherOpen(false)}
                                            className="fixed inset-0 z-30 cursor-default"
                                        />
                                        <div className="absolute left-0 right-0 z-40 mt-2 rounded-xl border border-line bg-surface p-1.5 text-ink shadow-lg">
                                            {availableEstates.map((estate) => {
                                                const isSelected = Number(estate.id) === Number(activeEstate?.id);
                                                const isSwitching = Number(switchingEstateId) === Number(estate.id);

                                                return (
                                                    <button
                                                        key={estate.id}
                                                        type="button"
                                                        disabled={Boolean(switchingEstateId)}
                                                        onClick={() => handleSwitchEstate(estate.id)}
                                                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                                                            isSelected
                                                                ? 'bg-surface-muted font-semibold text-ink'
                                                                : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
                                                        }`}
                                                    >
                                                        <span className="truncate">
                                                            {isSwitching ? `Switching to ${estate.name}...` : estate.name}
                                                        </span>
                                                        {isSelected && (
                                                            <Check className="h-4 w-4 shrink-0 text-brass" strokeWidth={2} aria-hidden="true" />
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </>
                                )}
                            </>
                        ) : (
                            <div className="rounded-lg border border-brass/25 bg-anchor-ink/5 px-3 py-2.5">
                                <p className="truncate text-sm font-semibold text-anchor-ink">
                                    {activeEstate?.name || 'No Estate Assigned'}
                                </p>
                                <p className="mt-0.5 font-mono text-[11px] text-anchor-muted">
                                    {roleName} Workspace
                                </p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div>
                        <p className="mb-1.5 px-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-anchor-muted">
                            {isTenant ? 'Resident Portal' : 'Workspace'}
                        </p>
                        <div className="flex items-center gap-2.5 rounded-lg border border-brass/25 bg-anchor-ink/5 px-3 py-2.5">
                            <Home className="h-4 w-4 shrink-0 text-brass" strokeWidth={1.75} aria-hidden="true" />
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-anchor-ink">
                                    {activeEstate?.name || 'Pending Assignment'}
                                </p>
                                <p className="font-mono text-[11px] text-anchor-muted">
                                    {roleName || 'Resident'}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Primary Navigation */}
            <nav aria-label="Sidebar navigation" className="flex-1 overflow-y-auto px-3 py-4">
                <ul className="space-y-1">
                    {visibleNavItems.map((item) => {
                        const Icon = item.icon;
                        const isActive =
                            item.implemented &&
                            (url === item.href || url.startsWith(`${item.href}/`) || url.startsWith(`${item.href}?`));

                        if (!item.implemented) {
                            return (
                                <li key={item.name}>
                                    <button
                                        type="button"
                                        disabled
                                        aria-disabled="true"
                                        className="flex w-full cursor-not-allowed items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-anchor-muted/60"
                                    >
                                        <span className="flex items-center gap-3 min-w-0">
                                            <Icon className="h-5 w-5 shrink-0 text-anchor-muted/50" strokeWidth={1.75} aria-hidden="true" />
                                            <span className="truncate">{item.name}</span>
                                        </span>
                                        <span className="rounded-full bg-anchor-ink/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-anchor-muted/70">
                                            Soon
                                        </span>
                                    </button>
                                </li>
                            );
                        }

                        return (
                            <li key={item.name}>
                                <Link
                                    href={route(item.routeName)}
                                    prefetch
                                    onClick={onNavigate}
                                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass ${
                                        isActive
                                            ? 'bg-anchor-ink/10 text-anchor-ink'
                                            : 'text-anchor-muted hover:bg-anchor-ink/5 hover:text-anchor-ink'
                                    }`}
                                >
                                    <Icon
                                        className={`h-5 w-5 shrink-0 ${
                                            isActive ? 'text-brass' : 'text-anchor-muted'
                                        }`}
                                        strokeWidth={1.75}
                                        aria-hidden="true"
                                    />
                                    <span className="truncate">{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Sidebar Footer */}
            <div className="border-t border-anchor-ink/10 p-4">
                <div className="flex items-center justify-between gap-3 rounded-lg bg-anchor-ink/5 px-3 py-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brass/15 font-mono text-xs font-semibold text-brass ring-1 ring-brass/30">
                            {initials}
                        </span>
                        <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-anchor-ink">{fullName}</p>
                            <p className="truncate font-mono text-[10px] uppercase tracking-wider text-anchor-muted">
                                {roleName || 'Member'}
                            </p>
                        </div>
                    </div>

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        aria-label="Sign out"
                        title="Sign out"
                        className="rounded-lg p-1.5 text-anchor-muted hover:bg-anchor-ink/10 hover:text-anchor-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                    >
                        <LogOut className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-canvas text-ink flex selection:bg-brass/20 selection:text-ink">
            <Head title={`${title} — EstateSync`} />

            {/* Desktop Anchor Sidebar */}
            <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:sticky lg:top-0 lg:h-screen border-r border-brass/15">
                {renderSidebarBody()}
            </aside>

            {/* Mobile Drawer Sidebar */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden">
                    <button
                        type="button"
                        aria-label="Close sidebar overlay"
                        onClick={() => setMobileMenuOpen(false)}
                        className="fixed inset-0 bg-anchor/60 backdrop-blur-sm"
                    />
                    <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-brass/20 shadow-xl">
                        {renderSidebarBody(() => setMobileMenuOpen(false))}
                    </aside>
                </div>
            )}

            {/* Main Content Column */}
            <div className="flex min-w-0 flex-1 flex-col">
                {/* Sticky Top Bar */}
                <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-surface/90 px-4 backdrop-blur sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            aria-label="Open navigation menu"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:bg-surface-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
                        >
                            <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                        </button>

                        <div className="min-w-0">
                            <div className="flex items-center gap-2">
                                <h1 className="truncate font-display text-base sm:text-lg font-bold tracking-tight text-ink">
                                    {title}
                                </h1>
                                {activeEstate?.name && (
                                    <span className="hidden sm:inline-flex items-center rounded-full bg-brass/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brass ring-1 ring-inset ring-brass/30 truncate max-w-[220px]">
                                        {activeEstate.name}
                                    </span>
                                )}
                            </div>
                            {subtitle && (
                                <p className="hidden md:block truncate text-xs text-ink-muted">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                        {actions && <div className="hidden sm:flex items-center gap-2">{actions}</div>}

                        {/* User Dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setUserMenuOpen((prev) => !prev)}
                                className="inline-flex items-center gap-2.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-left transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                            >
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-anchor font-mono text-[11px] font-semibold text-brass">
                                    {initials}
                                </span>
                                <span className="hidden md:block">
                                    <span className="block max-w-[140px] truncate text-xs font-semibold text-ink">
                                        {fullName}
                                    </span>
                                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                                        {roleName || 'Member'}
                                    </span>
                                </span>
                                <ChevronDown
                                    className={`hidden md:block h-3.5 w-3.5 text-ink-muted transition-transform ${
                                        userMenuOpen ? 'rotate-180' : ''
                                    }`}
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                />
                            </button>

                            {userMenuOpen && (
                                <>
                                    <button
                                        type="button"
                                        aria-label="Close user menu"
                                        onClick={() => setUserMenuOpen(false)}
                                        className="fixed inset-0 z-30 cursor-default"
                                    />
                                    <div className="absolute right-0 z-40 mt-2 w-56 rounded-2xl border border-line bg-surface p-2 shadow-lg">
                                        <div className="border-b border-line px-3 py-2.5">
                                            <p className="truncate text-sm font-semibold text-ink">{fullName}</p>
                                            <p className="truncate text-xs text-ink-muted">{user?.email}</p>
                                        </div>
                                        <div className="space-y-1 pt-1.5">
                                            <button
                                                type="button"
                                                onClick={handleToggleTheme}
                                                className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-ink hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                                            >
                                                <span className="flex items-center gap-2">
                                                    {isDark ? (
                                                        <Sun className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                                    ) : (
                                                        <Moon className="h-4 w-4 text-brass" strokeWidth={1.75} aria-hidden="true" />
                                                    )}
                                                    <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                                                </span>
                                                <span className="rounded-full bg-surface-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                                                    {isDark ? 'Dark' : 'Light'}
                                                </span>
                                            </button>
                                            <Link
                                                href={route('logout')}
                                                method="post"
                                                as="button"
                                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                                            >
                                                <LogOut className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                                Sign Out
                                            </Link>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Workspace Canvas */}
                <main className="flex-1">
                    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                        {showFlash && (
                            <div
                                role="status"
                                className={`mb-6 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
                                    activeFlash.type === 'success'
                                        ? 'border-signal/25 bg-signal/10 text-signal'
                                        : activeFlash.type === 'warning'
                                          ? 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                                          : 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400'
                                }`}
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    {activeFlash.type === 'success' ? (
                                        <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                                    ) : activeFlash.type === 'warning' ? (
                                        <AlertTriangle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                                    ) : (
                                        <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                                    )}
                                    <span className="font-medium">{activeFlash.message}</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setDismissedFlash(activeFlash.key)}
                                    aria-label="Dismiss notification"
                                    className="rounded-lg p-1 hover:bg-surface/40 transition-colors"
                                >
                                    <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                                </button>
                            </div>
                        )}

                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
