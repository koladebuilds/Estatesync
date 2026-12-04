<?php

namespace App\Http\Middleware;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user() ? $request->user()->load('role') : null;
        $roleName = $user?->role?->name;

        $availableEstates = collect();
        $activeEstate = null;

        if ($user && in_array($roleName, ['Admin', 'Manager'], true)) {
            $activeEstateId = $request->session()->get('active_estate_id');

            $availableEstates = $user->estates()->get(['estates.id', 'estates.name']);

            $activeEstate = $activeEstateId
                ? $availableEstates->firstWhere('id', $activeEstateId)
                : $availableEstates->first();

            if (! $activeEstate && $availableEstates->isNotEmpty()) {
                $activeEstate = $availableEstates->first();
            }

            if ($activeEstate && $activeEstateId !== $activeEstate->id) {
                $request->session()->put('active_estate_id', $activeEstate->id);
            }

            if ($activeEstate) {
                $activeEstate
                    ->load('blocks:id,estate_id,name')
                    ->loadCount(['blocks', 'units']);
            }
        } elseif ($user && $roleName === 'Tenant') {
            $activeEstate = $this->resolveTenantEstateSummary($user);
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'first_name' => $user->first_name,
                    'last_name' => $user->last_name,
                    'email' => $user->email,
                    'account_type' => $user->account_type,
                    'role' => $user->role ? [
                        'id' => $user->role->id,
                        'name' => $user->role->name,
                    ] : null,
                ] : null,

                'allowed_menus' => $this->getAllowedMenus($user),
            ],

            'workspace' => [
                'active_estate' => $activeEstate,
                'available_estates' => $availableEstates,
            ],

            'flash' => [
                'success' => $request->session()->get('success'),
                'warning' => $request->session()->get('warning'),
                'error' => $request->session()->get('error'),
            ],
        ];
    }

    /**
     * Resolve minimal read-only estate info for a Tenant from their active tenancy.
     *
     * @return array{id: int, name: string}|null
     */
    private function resolveTenantEstateSummary(User $user): ?array
    {
        $estate = DB::table('tenancies')
            ->join('units', 'tenancies.property_id', '=', 'units.id')
            ->join('estates', 'units.estate_id', '=', 'estates.id')
            ->leftJoin('tenancy_statuses', 'tenancies.tenancy_status_id', '=', 'tenancy_statuses.id')
            ->where('tenancies.user_id', $user->id)
            ->where(function ($query): void {
                $query->whereRaw("LOWER(tenancy_statuses.name) = 'active'")
                    ->orWhere(function ($fallback): void {
                        $fallback->whereNull('tenancies.move_out_date')
                            ->whereRaw("LOWER(COALESCE(tenancy_statuses.name, '')) NOT IN ('ended', 'terminated', 'expired', 'cancelled', 'inactive')");
                    });
            })
            ->orderByRaw("CASE WHEN LOWER(COALESCE(tenancy_statuses.name, '')) = 'active' THEN 0 ELSE 1 END")
            ->orderByDesc('tenancies.move_in_date')
            ->orderByDesc('tenancies.id')
            ->select(['estates.id', 'estates.name'])
            ->first();

        if (! $estate) {
            return null;
        }

        return [
            'id' => (int) $estate->id,
            'name' => (string) $estate->name,
        ];
    }

    /**
     * @return list<string>
     */
    private function getAllowedMenus(?User $user): array
    {
        $role = $user?->role?->name;

        if (! $role) {
            return [];
        }

        if (in_array($role, ['Admin', 'Manager'], true)) {
            return [
                'Dashboard',
                'Properties',
                'Users',
                'Tenants',
                'Tenancies',
                'Maintenance',
                'Invoices',
                'Payments',
                'Gate Passes',
                'Reports',
                'Settings',
            ];
        }

        if ($role === 'Tenant') {
            return [
                'Dashboard',
                'Payments',
                'Gate Passes',
                'Maintenance',
                'Settings',
            ];
        }

        return [
            'Dashboard',
            'Maintenance',
            'Gate Passes',
            'Settings',
        ];
    }
}
