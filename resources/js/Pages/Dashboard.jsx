import React from 'react';
import { usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import AdminDashboard from '@/Components/Dashboard/AdminDashboard';
import TenantDashboard from '@/Components/Dashboard/TenantDashboard';
import EstateSetupOnboarding from './Onboarding/EstateSetupOnboarding';
import BlockSetupOnboarding from './Onboarding/BlockSetupOnboarding';
import UnitSetupOnboarding from './Onboarding/UnitSetupOnboarding';

export default function Dashboard({
    dashboard_role = null,
    admin_dashboard = null,
    tenant_dashboard = null,
}) {
    const { auth, workspace } = usePage().props;
    const user = auth?.user;
    const roleName = user?.role?.name;
    const activeEstate = workspace?.active_estate ?? null;

    // 3-step estate onboarding triggers strictly for Admin/Owner accounts—never for Tenants or Staff.
    const isAdmin = roleName === 'Admin';

    if (isAdmin && !activeEstate) {
        return <EstateSetupOnboarding />;
    }

    if (isAdmin && activeEstate.blocks_count === 0) {
        return <BlockSetupOnboarding activeEstate={activeEstate} />;
    }

    if (isAdmin && activeEstate.units_count === 0) {
        return <UnitSetupOnboarding activeEstate={activeEstate} />;
    }

    const effectiveRole = dashboard_role ?? roleName?.toLowerCase();

    if (effectiveRole === 'tenant') {
        return (
            <AuthenticatedLayout
                title="Resident Dashboard"
                subtitle="Your residence, rent balance, gate passes, and maintenance updates"
            >
                <TenantDashboard data={tenant_dashboard} user={user} />
            </AuthenticatedLayout>
        );
    }

    if (effectiveRole === 'admin' || effectiveRole === 'manager') {
        return (
            <AuthenticatedLayout
                title="Dashboard"
                subtitle="Active estate operations, collections, and maintenance overview"
            >
                <AdminDashboard data={admin_dashboard} activeEstate={activeEstate} user={user} />
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout title="Dashboard" subtitle="EstateSync workspace overview">
            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-line bg-surface p-8 text-center shadow-sm dark:shadow-none">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                    Staff Workspace
                </p>
                <h2 className="mt-2 text-xl font-bold text-ink">
                    Welcome back, {user?.first_name || 'Team Member'}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                    Use the sidebar to access your assigned maintenance and gate-pass operations.
                </p>
            </div>
        </AuthenticatedLayout>
    );
}
