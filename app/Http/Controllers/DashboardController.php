<?php

namespace App\Http\Controllers;

use App\Models\Estate;
use App\Models\State;
use App\Models\UnitType;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user()->loadMissing('role');
        $roleName = $user->role?->name;

        if (in_array($roleName, ['Admin', 'Manager'], true)) {
            return $this->renderManagementDashboard($request, $user, $roleName);
        }

        if ($roleName === 'Tenant') {
            return Inertia::render('Dashboard', [
                'dashboard_role' => 'tenant',
                'tenant_dashboard' => $this->buildTenantPayload($user),
            ]);
        }

        return Inertia::render('Dashboard', [
            'dashboard_role' => strtolower((string) ($roleName ?? 'staff')),
        ]);
    }

    private function renderManagementDashboard(Request $request, User $user, string $roleName): Response
    {
        $activeEstate = $this->resolveActiveEstate($request, $user);
        $isAdmin = $roleName === 'Admin';
        $needsOnboarding = $isAdmin && (
            ! $activeEstate
            || $activeEstate->blocks_count === 0
            || $activeEstate->units_count === 0
        );

        if ($needsOnboarding) {
            return Inertia::render('Dashboard', [
                'dashboard_role' => 'admin',
                'lookups' => [
                    'states' => State::query()
                        ->orderBy('name')
                        ->get(['id', 'name']),
                    'unit_types' => UnitType::query()
                        ->orderBy('name')
                        ->get(['id', 'name']),
                ],
                'admin_dashboard' => null,
            ]);
        }

        return Inertia::render('Dashboard', [
            'dashboard_role' => strtolower($roleName),
            'admin_dashboard' => $activeEstate
                ? $this->buildAdminPayload($activeEstate)
                : null,
        ]);
    }

    private function resolveActiveEstate(Request $request, User $user): ?Estate
    {
        $activeEstateId = $request->session()->get('active_estate_id');

        $estate = null;

        if ($activeEstateId) {
            $estate = $user->estates()
                ->where('estates.id', $activeEstateId)
                ->first(['estates.id', 'estates.name', 'estates.city']);
        }

        if (! $estate) {
            $estate = $user->estates()
                ->first(['estates.id', 'estates.name', 'estates.city']);
        }

        if ($estate) {
            $estate->loadCount(['blocks', 'units']);
        }

        return $estate;
    }

    /**
     * Build strictly active-estate-scoped operational metrics for Admin/Manager roles.
     *
     * @return array<string, mixed>
     */
    private function buildAdminPayload(Estate $estate): array
    {
        $estateId = $estate->id;
        $now = now();
        $startOfMonth = $now->copy()->startOfMonth();
        $startOfPreviousMonth = $now->copy()->subMonthNoOverflow()->startOfMonth();
        $endOfPreviousMonth = $startOfMonth->copy()->subSecond();
        $sixMonthsStart = $now->copy()->subMonthsNoOverflow(5)->startOfMonth();

        $unitCounts = DB::table('units')
            ->leftJoin('unit_statuses', 'units.unit_status_id', '=', 'unit_statuses.id')
            ->where('units.estate_id', $estateId)
            ->selectRaw('COUNT(units.id) as total_units')
            ->selectRaw("SUM(CASE WHEN LOWER(COALESCE(unit_statuses.name, '')) IN ('occupied', 'rented') THEN 1 ELSE 0 END) as occupied_units")
            ->selectRaw("SUM(CASE WHEN LOWER(COALESCE(unit_statuses.name, '')) IN ('maintenance', 'under maintenance') THEN 1 ELSE 0 END) as maintenance_units")
            ->first();

        $totalUnits = (int) ($unitCounts->total_units ?? 0);
        $occupiedUnits = (int) ($unitCounts->occupied_units ?? 0);
        $maintenanceUnits = (int) ($unitCounts->maintenance_units ?? 0);
        $vacantUnits = max(0, $totalUnits - $occupiedUnits - $maintenanceUnits);
        $occupancyRate = $totalUnits > 0 ? round(($occupiedUnits / $totalUnits) * 100, 1) : 0.0;

        $paidPaymentsBase = DB::table('payments')
            ->join('invoices', 'payments.invoice_id', '=', 'invoices.id')
            ->join('tenancies', 'invoices.tenancy_id', '=', 'tenancies.id')
            ->join('units', 'tenancies.property_id', '=', 'units.id')
            ->leftJoin('payment_statuses', 'payments.payment_status_id', '=', 'payment_statuses.id')
            ->where('units.estate_id', $estateId)
            ->whereRaw("LOWER(COALESCE(payment_statuses.name, '')) IN ('paid', 'completed', 'successful', 'success', 'verified')");

        $rentCollectedMonth = (float) (clone $paidPaymentsBase)
            ->whereRaw('COALESCE(payments.paid_at, payments.created_at) >= ?', [$startOfMonth->toDateTimeString()])
            ->sum('payments.amount');

        $rentCollectedPreviousMonth = (float) (clone $paidPaymentsBase)
            ->whereRaw('COALESCE(payments.paid_at, payments.created_at) BETWEEN ? AND ?', [
                $startOfPreviousMonth->toDateTimeString(),
                $endOfPreviousMonth->toDateTimeString(),
            ])
            ->sum('payments.amount');

        $rentChangePercent = $rentCollectedPreviousMonth > 0
            ? round((($rentCollectedMonth - $rentCollectedPreviousMonth) / $rentCollectedPreviousMonth) * 100, 1)
            : null;

        $maintenanceBase = DB::table('maintenance_requests')
            ->join('tenancies', 'maintenance_requests.tenancy_id', '=', 'tenancies.id')
            ->join('units', 'tenancies.property_id', '=', 'units.id')
            ->leftJoin('maintenance_statuses', 'maintenance_requests.maintenance_status_id', '=', 'maintenance_statuses.id')
            ->leftJoin('maintenance_priorities', 'maintenance_requests.maintenance_priority_id', '=', 'maintenance_priorities.id')
            ->where('units.estate_id', $estateId)
            ->whereNull('maintenance_requests.resolved_at')
            ->whereRaw("LOWER(COALESCE(maintenance_statuses.name, '')) NOT IN ('resolved', 'closed', 'completed', 'cancelled')");

        $openMaintenanceCount = (clone $maintenanceBase)->count();
        $highPriorityMaintenanceCount = (clone $maintenanceBase)
            ->whereRaw("LOWER(COALESCE(maintenance_priorities.name, '')) IN ('high', 'urgent', 'critical')")
            ->count();

        $activeTenanciesCount = DB::table('tenancies')
            ->join('units', 'tenancies.property_id', '=', 'units.id')
            ->leftJoin('tenancy_statuses', 'tenancies.tenancy_status_id', '=', 'tenancy_statuses.id')
            ->where('units.estate_id', $estateId)
            ->where(function ($query): void {
                $query->whereRaw("LOWER(COALESCE(tenancy_statuses.name, '')) = 'active'")
                    ->orWhere(function ($fallback): void {
                        $fallback->whereNull('tenancies.move_out_date')
                            ->whereRaw("LOWER(COALESCE(tenancy_statuses.name, '')) NOT IN ('ended', 'terminated', 'expired', 'cancelled', 'inactive')");
                    });
            })
            ->count();

        $activeGatePassesCount = DB::table('gate_passes')
            ->join('tenancies', 'gate_passes.tenancy_id', '=', 'tenancies.id')
            ->join('units', 'tenancies.property_id', '=', 'units.id')
            ->leftJoin('gate_pass_statuses', 'gate_passes.gate_pass_status_id', '=', 'gate_pass_statuses.id')
            ->where('units.estate_id', $estateId)
            ->where('gate_passes.expires_at', '>=', $now->toDateTimeString())
            ->whereRaw("LOWER(COALESCE(gate_pass_statuses.name, '')) NOT IN ('expired', 'revoked', 'cancelled', 'used', 'checked out')")
            ->count();

        $monthlyRows = (clone $paidPaymentsBase)
            ->whereRaw('COALESCE(payments.paid_at, payments.created_at) >= ?', [$sixMonthsStart->toDateTimeString()])
            ->selectRaw('payments.amount, COALESCE(payments.paid_at, payments.created_at) as effective_paid_at')
            ->get();

        $totalsByMonth = [];
        foreach ($monthlyRows as $row) {
            $monthKey = Carbon::parse($row->effective_paid_at)->format('Y-m');
            $totalsByMonth[$monthKey] = ($totalsByMonth[$monthKey] ?? 0.0) + (float) $row->amount;
        }

        $monthlyCollections = [];
        for ($i = 5; $i >= 0; $i--) {
            $monthDate = $now->copy()->subMonthsNoOverflow($i);
            $monthKey = $monthDate->format('Y-m');
            $monthlyCollections[] = [
                'month' => $monthDate->format('M'),
                'amount' => round($totalsByMonth[$monthKey] ?? 0.0, 2),
            ];
        }

        $recentPayments = DB::table('payments')
            ->join('invoices', 'payments.invoice_id', '=', 'invoices.id')
            ->join('tenancies', 'invoices.tenancy_id', '=', 'tenancies.id')
            ->join('users', 'tenancies.user_id', '=', 'users.id')
            ->join('units', 'tenancies.property_id', '=', 'units.id')
            ->leftJoin('blocks', 'units.block_id', '=', 'blocks.id')
            ->leftJoin('payment_statuses', 'payments.payment_status_id', '=', 'payment_statuses.id')
            ->where('units.estate_id', $estateId)
            ->orderByRaw('COALESCE(payments.paid_at, payments.created_at) DESC')
            ->orderByDesc('payments.id')
            ->limit(5)
            ->get([
                'payments.id',
                'payments.amount',
                'payments.payment_reference',
                'payments.paid_at',
                'payments.created_at',
                'users.first_name',
                'users.last_name',
                'units.title as unit_title',
                'blocks.name as block_name',
                'payment_statuses.name as status_name',
            ])
            ->map(fn ($payment): array => [
                'id' => (int) $payment->id,
                'tenant_name' => trim($payment->first_name.' '.$payment->last_name),
                'unit_label' => $payment->block_name
                    ? $payment->block_name.' · '.$payment->unit_title
                    : (string) $payment->unit_title,
                'amount' => (float) $payment->amount,
                'reference' => (string) $payment->payment_reference,
                'status' => (string) ($payment->status_name ?? 'Recorded'),
                'paid_at' => Carbon::parse($payment->paid_at ?? $payment->created_at)->format('M j, Y'),
            ])
            ->values()
            ->all();

        $openMaintenance = (clone $maintenanceBase)
            ->leftJoin('blocks', 'units.block_id', '=', 'blocks.id')
            ->orderByDesc('maintenance_requests.created_at')
            ->orderByDesc('maintenance_requests.id')
            ->limit(5)
            ->get([
                'maintenance_requests.id',
                'maintenance_requests.title',
                'maintenance_requests.created_at',
                'units.title as unit_title',
                'blocks.name as block_name',
                'maintenance_priorities.name as priority_name',
                'maintenance_statuses.name as status_name',
            ])
            ->map(fn ($ticket): array => [
                'id' => (int) $ticket->id,
                'title' => (string) $ticket->title,
                'unit_label' => $ticket->block_name
                    ? $ticket->block_name.' · '.$ticket->unit_title
                    : (string) $ticket->unit_title,
                'priority' => (string) ($ticket->priority_name ?? 'Normal'),
                'status' => (string) ($ticket->status_name ?? 'Open'),
                'created_at' => Carbon::parse($ticket->created_at)->diffForHumans(),
            ])
            ->values()
            ->all();

        $blocks = DB::table('blocks')
            ->leftJoin('units', 'blocks.id', '=', 'units.block_id')
            ->leftJoin('unit_statuses', 'units.unit_status_id', '=', 'unit_statuses.id')
            ->where('blocks.estate_id', $estateId)
            ->groupBy('blocks.id', 'blocks.name')
            ->orderBy('blocks.name')
            ->limit(6)
            ->select([
                'blocks.id',
                'blocks.name',
            ])
            ->selectRaw('COUNT(units.id) as units_count')
            ->selectRaw("SUM(CASE WHEN LOWER(COALESCE(unit_statuses.name, '')) IN ('occupied', 'rented') THEN 1 ELSE 0 END) as occupied_units_count")
            ->get()
            ->map(fn ($block): array => [
                'id' => (int) $block->id,
                'name' => (string) $block->name,
                'units_count' => (int) $block->units_count,
                'occupied_units_count' => (int) ($block->occupied_units_count ?? 0),
            ])
            ->values()
            ->all();

        return [
            'metrics' => [
                'total_units' => $totalUnits,
                'occupied_units' => $occupiedUnits,
                'vacant_units' => $vacantUnits,
                'maintenance_units' => $maintenanceUnits,
                'occupancy_rate' => $occupancyRate,
                'rent_collected_month' => round($rentCollectedMonth, 2),
                'rent_collected_previous_month' => round($rentCollectedPreviousMonth, 2),
                'rent_change_percent' => $rentChangePercent,
                'open_maintenance_count' => $openMaintenanceCount,
                'high_priority_maintenance_count' => $highPriorityMaintenanceCount,
                'active_tenancies_count' => $activeTenanciesCount,
                'active_gate_passes_count' => $activeGatePassesCount,
            ],
            'monthly_collections' => $monthlyCollections,
            'recent_payments' => $recentPayments,
            'open_maintenance' => $openMaintenance,
            'portfolio_snapshot' => [
                'estate_name' => $estate->name,
                'city' => $estate->city,
                'blocks_count' => (int) $estate->blocks_count,
                'units_count' => $totalUnits,
                'blocks' => $blocks,
            ],
        ];
    }

    /**
     * Build strictly auth()->id()-scoped resident data for Tenant users.
     *
     * @return array<string, mixed>
     */
    private function buildTenantPayload(User $user): array
    {
        $now = now();

        $activeTenancy = DB::table('tenancies')
            ->join('units', 'tenancies.property_id', '=', 'units.id')
            ->join('estates', 'units.estate_id', '=', 'estates.id')
            ->leftJoin('blocks', 'units.block_id', '=', 'blocks.id')
            ->leftJoin('unit_types', 'units.unit_type_id', '=', 'unit_types.id')
            ->leftJoin('tenancy_statuses', 'tenancies.tenancy_status_id', '=', 'tenancy_statuses.id')
            ->where('tenancies.user_id', $user->id)
            ->where(function ($query): void {
                $query->whereRaw("LOWER(COALESCE(tenancy_statuses.name, '')) = 'active'")
                    ->orWhere(function ($fallback): void {
                        $fallback->whereNull('tenancies.move_out_date')
                            ->whereRaw("LOWER(COALESCE(tenancy_statuses.name, '')) NOT IN ('ended', 'terminated', 'expired', 'cancelled', 'inactive')");
                    });
            })
            ->orderByRaw("CASE WHEN LOWER(COALESCE(tenancy_statuses.name, '')) = 'active' THEN 0 ELSE 1 END")
            ->orderByDesc('tenancies.move_in_date')
            ->orderByDesc('tenancies.id')
            ->select([
                'tenancies.id',
                'tenancies.move_in_date',
                'tenancies.move_out_date',
                'tenancies.rent_amount',
                'tenancy_statuses.name as tenancy_status',
                'units.title as unit_title',
                'units.property_code',
                'units.bedrooms',
                'units.bathrooms',
                'units.floor_number',
                'unit_types.name as unit_type',
                'blocks.name as block_name',
                'estates.name as estate_name',
                'estates.city as estate_city',
            ])
            ->first();

        if (! $activeTenancy) {
            return [
                'has_active_tenancy' => false,
                'lease' => null,
                'billing' => null,
                'active_gate_passes_count' => 0,
                'gate_passes' => [],
                'open_maintenance_count' => 0,
                'maintenance_requests' => [],
                'payment_history' => [],
            ];
        }

        $tenancyId = (int) $activeTenancy->id;

        $unpaidInvoices = DB::table('invoices')
            ->leftJoin('invoice_statuses', 'invoices.invoice_status_id', '=', 'invoice_statuses.id')
            ->where('invoices.tenancy_id', $tenancyId)
            ->whereNull('invoices.paid_at')
            ->whereRaw("LOWER(COALESCE(invoice_statuses.name, '')) NOT IN ('paid', 'cancelled', 'void')")
            ->orderBy('invoices.due_date')
            ->get([
                'invoices.id',
                'invoices.amount',
                'invoices.due_date',
                'invoice_statuses.name as status_name',
            ]);

        $currentBalance = round((float) $unpaidInvoices->sum('amount'), 2);
        $nextInvoice = $unpaidInvoices->first();
        $overdueCount = $unpaidInvoices->filter(
            fn ($invoice): bool => Carbon::parse($invoice->due_date)->lt($now->copy()->startOfDay())
        )->count();

        $billingStatus = 'Paid';
        if ($overdueCount > 0) {
            $billingStatus = 'Overdue';
        } elseif ($currentBalance > 0) {
            $billingStatus = 'Due';
        }

        $gatePassesQuery = DB::table('gate_passes')
            ->leftJoin('gate_pass_statuses', 'gate_passes.gate_pass_status_id', '=', 'gate_pass_statuses.id')
            ->where('gate_passes.tenancy_id', $tenancyId)
            ->where('gate_passes.expires_at', '>=', $now->toDateTimeString())
            ->whereRaw("LOWER(COALESCE(gate_pass_statuses.name, '')) NOT IN ('expired', 'revoked', 'cancelled', 'used', 'checked out')");

        $activeGatePassesCount = (clone $gatePassesQuery)->count();

        $gatePasses = (clone $gatePassesQuery)
            ->orderBy('gate_passes.expected_arrival')
            ->limit(5)
            ->get([
                'gate_passes.id',
                'gate_passes.visitor_name',
                'gate_passes.access_code',
                'gate_passes.vehicle_plate',
                'gate_passes.expected_arrival',
                'gate_passes.expires_at',
                'gate_pass_statuses.name as status_name',
            ])
            ->map(fn ($pass): array => [
                'id' => (int) $pass->id,
                'visitor_name' => (string) $pass->visitor_name,
                'access_code' => (string) $pass->access_code,
                'vehicle_plate' => $pass->vehicle_plate ? (string) $pass->vehicle_plate : null,
                'expected_arrival' => Carbon::parse($pass->expected_arrival)->format('M j, g:i A'),
                'expires_at' => Carbon::parse($pass->expires_at)->format('M j, g:i A'),
                'status' => (string) ($pass->status_name ?? 'Active'),
            ])
            ->values()
            ->all();

        $openMaintenanceCount = DB::table('maintenance_requests')
            ->leftJoin('maintenance_statuses', 'maintenance_requests.maintenance_status_id', '=', 'maintenance_statuses.id')
            ->where('maintenance_requests.tenancy_id', $tenancyId)
            ->whereNull('maintenance_requests.resolved_at')
            ->whereRaw("LOWER(COALESCE(maintenance_statuses.name, '')) NOT IN ('resolved', 'closed', 'completed', 'cancelled')")
            ->count();

        $maintenanceRequests = DB::table('maintenance_requests')
            ->leftJoin('maintenance_statuses', 'maintenance_requests.maintenance_status_id', '=', 'maintenance_statuses.id')
            ->leftJoin('maintenance_priorities', 'maintenance_requests.maintenance_priority_id', '=', 'maintenance_priorities.id')
            ->where('maintenance_requests.tenancy_id', $tenancyId)
            ->orderByDesc('maintenance_requests.created_at')
            ->orderByDesc('maintenance_requests.id')
            ->limit(5)
            ->get([
                'maintenance_requests.id',
                'maintenance_requests.title',
                'maintenance_requests.created_at',
                'maintenance_priorities.name as priority_name',
                'maintenance_statuses.name as status_name',
            ])
            ->map(fn ($ticket): array => [
                'id' => (int) $ticket->id,
                'title' => (string) $ticket->title,
                'priority' => (string) ($ticket->priority_name ?? 'Normal'),
                'status' => (string) ($ticket->status_name ?? 'Open'),
                'created_at' => Carbon::parse($ticket->created_at)->diffForHumans(),
            ])
            ->values()
            ->all();

        $paymentHistory = DB::table('payments')
            ->join('invoices', 'payments.invoice_id', '=', 'invoices.id')
            ->leftJoin('payment_statuses', 'payments.payment_status_id', '=', 'payment_statuses.id')
            ->leftJoin('payment_methods', 'payments.payment_method_id', '=', 'payment_methods.id')
            ->where('invoices.tenancy_id', $tenancyId)
            ->orderByRaw('COALESCE(payments.paid_at, payments.created_at) DESC')
            ->orderByDesc('payments.id')
            ->limit(6)
            ->get([
                'payments.id',
                'payments.payment_reference',
                'payments.amount',
                'payments.paid_at',
                'payments.created_at',
                'invoices.invoice_number',
                'payment_methods.name as method_name',
                'payment_statuses.name as status_name',
            ])
            ->map(fn ($payment): array => [
                'id' => (int) $payment->id,
                'reference' => (string) $payment->payment_reference,
                'invoice_number' => (string) $payment->invoice_number,
                'amount' => (float) $payment->amount,
                'method' => (string) ($payment->method_name ?? 'Transfer'),
                'status' => (string) ($payment->status_name ?? 'Paid'),
                'paid_at' => Carbon::parse($payment->paid_at ?? $payment->created_at)->format('M j, Y'),
            ])
            ->values()
            ->all();

        return [
            'has_active_tenancy' => true,
            'lease' => [
                'id' => $tenancyId,
                'estate_name' => (string) $activeTenancy->estate_name,
                'estate_city' => $activeTenancy->estate_city ? (string) $activeTenancy->estate_city : null,
                'block_name' => $activeTenancy->block_name ? (string) $activeTenancy->block_name : null,
                'unit_title' => (string) $activeTenancy->unit_title,
                'property_code' => (string) $activeTenancy->property_code,
                'unit_type' => $activeTenancy->unit_type ? (string) $activeTenancy->unit_type : null,
                'bedrooms' => (int) $activeTenancy->bedrooms,
                'bathrooms' => (int) $activeTenancy->bathrooms,
                'floor_number' => $activeTenancy->floor_number !== null ? (int) $activeTenancy->floor_number : null,
                'move_in_date' => Carbon::parse($activeTenancy->move_in_date)->format('M j, Y'),
                'move_out_date' => $activeTenancy->move_out_date
                    ? Carbon::parse($activeTenancy->move_out_date)->format('M j, Y')
                    : null,
                'rent_amount' => (float) $activeTenancy->rent_amount,
                'status' => (string) ($activeTenancy->tenancy_status ?? 'Active'),
            ],
            'billing' => [
                'current_balance' => $currentBalance,
                'next_due_date' => $nextInvoice ? Carbon::parse($nextInvoice->due_date)->format('M j, Y') : null,
                'next_due_amount' => $nextInvoice ? (float) $nextInvoice->amount : 0.0,
                'overdue_count' => $overdueCount,
                'status' => $billingStatus,
            ],
            'active_gate_passes_count' => $activeGatePassesCount,
            'gate_passes' => $gatePasses,
            'open_maintenance_count' => $openMaintenanceCount,
            'maintenance_requests' => $maintenanceRequests,
            'payment_history' => $paymentHistory,
        ];
    }
}
