<?php

namespace Tests\Feature;

use App\Models\Block;
use App\Models\Estate;
use App\Models\GatePass;
use App\Models\Invoice;
use App\Models\MaintenanceRequest;
use App\Models\Payment;
use App\Models\Role;
use App\Models\State;
use App\Models\Tenancy;
use App\Models\Unit;
use App\Models\UnitStatus;
use App\Models\UnitType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardRoleSeparationTest extends TestCase
{
    use RefreshDatabase;

    private Role $adminRole;

    private Role $managerRole;

    private Role $tenantRole;

    private State $state;

    private UnitType $unitType;

    private UnitStatus $occupiedStatus;

    private UnitStatus $vacantStatus;

    private int $activeTenancyStatusId;

    private int $unpaidInvoiceStatusId;

    private int $paidInvoiceStatusId;

    private int $rentInvoiceTypeId;

    private int $paidPaymentStatusId;

    private int $transferPaymentMethodId;

    private int $openMaintenanceStatusId;

    private int $resolvedMaintenanceStatusId;

    private int $highPriorityId;

    private int $normalPriorityId;

    private int $activeGatePassStatusId;

    protected function setUp(): void
    {
        parent::setUp();

        $this->adminRole = Role::create(['name' => 'Admin', 'description' => 'Estate owner']);
        $this->managerRole = Role::create(['name' => 'Manager', 'description' => 'Estate manager']);
        $this->tenantRole = Role::create(['name' => 'Tenant', 'description' => 'Resident tenant']);

        $this->state = new State;
        $this->state->name = 'Lagos';
        $this->state->save();

        $this->unitType = UnitType::create(['name' => 'Apartment']);
        $this->occupiedStatus = UnitStatus::create(['name' => 'Occupied']);
        $this->vacantStatus = UnitStatus::create(['name' => 'Vacant']);

        $now = now();
        $this->activeTenancyStatusId = DB::table('tenancy_statuses')->insertGetId([
            'name' => 'Active',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->unpaidInvoiceStatusId = DB::table('invoice_statuses')->insertGetId([
            'name' => 'Unpaid',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->paidInvoiceStatusId = DB::table('invoice_statuses')->insertGetId([
            'name' => 'Paid',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->rentInvoiceTypeId = DB::table('invoice_types')->insertGetId([
            'name' => 'Rent',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->paidPaymentStatusId = DB::table('payment_statuses')->insertGetId([
            'name' => 'Paid',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->transferPaymentMethodId = DB::table('payment_methods')->insertGetId([
            'name' => 'Bank Transfer',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->openMaintenanceStatusId = DB::table('maintenance_statuses')->insertGetId([
            'name' => 'Open',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->resolvedMaintenanceStatusId = DB::table('maintenance_statuses')->insertGetId([
            'name' => 'Resolved',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->highPriorityId = DB::table('maintenance_priorities')->insertGetId([
            'name' => 'High',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->normalPriorityId = DB::table('maintenance_priorities')->insertGetId([
            'name' => 'Normal',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        $this->activeGatePassStatusId = DB::table('gate_pass_statuses')->insertGetId([
            'name' => 'Active',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
    }

    private function createUserWithRole(Role $role, string $firstName, string $lastName, string $email): User
    {
        $user = new User([
            'first_name' => $firstName,
            'last_name' => $lastName,
            'email' => $email,
            'password' => Hash::make('password'),
            'account_type' => 'individual',
            'role_id' => $role->id,
        ]);
        $user->email_verified_at = now();
        $user->save();

        return $user;
    }

    public function test_unlinked_email_onboarded_tenant_receives_empty_state_without_onboarding_or_admin_props(): void
    {
        $tenant = $this->createUserWithRole($this->tenantRole, 'Amaka', 'Eze', 'amaka@resident.ng');

        $this->actingAs($tenant)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('dashboard_role', 'tenant')
                ->where('workspace.active_estate', null)
                ->where('workspace.available_estates', [])
                ->where('auth.allowed_menus', ['Dashboard', 'Payments', 'Gate Passes', 'Maintenance', 'Settings'])
                ->where('tenant_dashboard.has_active_tenancy', false)
                ->where('tenant_dashboard.lease', null)
                ->where('tenant_dashboard.payment_history', [])
                ->missing('admin_dashboard')
                ->missing('lookups')
            );
    }

    public function test_tenant_dashboard_strictly_isolates_other_tenants_and_estate_wide_data(): void
    {
        $admin = $this->createUserWithRole($this->adminRole, 'Chinedu', 'Okafor', 'owner@estate.ng');
        $tenantA = $this->createUserWithRole($this->tenantRole, 'Tunde', 'Bakare', 'tunde@resident.ng');
        $tenantB = $this->createUserWithRole($this->tenantRole, 'Zainab', 'Musa', 'zainab@resident.ng');

        $estate = Estate::create([
            'name' => 'Lekki Gardens Phase 2',
            'address' => 'Plot 12 Admiralty Way',
            'city' => 'Lekki',
            'state_id' => $this->state->id,
        ]);
        $admin->estates()->attach($estate->id);

        $block = Block::create(['estate_id' => $estate->id, 'name' => 'Block A']);

        $unitA = Unit::create([
            'estate_id' => $estate->id,
            'block_id' => $block->id,
            'unit_type_id' => $this->unitType->id,
            'unit_status_id' => $this->occupiedStatus->id,
            'title' => 'Flat 4B',
            'bedrooms' => 3,
            'bathrooms' => 2,
        ]);

        $unitB = Unit::create([
            'estate_id' => $estate->id,
            'block_id' => $block->id,
            'unit_type_id' => $this->unitType->id,
            'unit_status_id' => $this->occupiedStatus->id,
            'title' => 'Flat 5A',
            'bedrooms' => 2,
            'bathrooms' => 2,
        ]);

        $tenancyA = Tenancy::create([
            'user_id' => $tenantA->id,
            'property_id' => $unitA->id,
            'tenancy_status_id' => $this->activeTenancyStatusId,
            'move_in_date' => now()->subMonths(4)->toDateString(),
            'rent_amount' => 2500000,
        ]);

        $tenancyB = Tenancy::create([
            'user_id' => $tenantB->id,
            'property_id' => $unitB->id,
            'tenancy_status_id' => $this->activeTenancyStatusId,
            'move_in_date' => now()->subMonths(2)->toDateString(),
            'rent_amount' => 3200000,
        ]);

        // Tenant A: 1 paid invoice + 1 unpaid upcoming invoice
        $paidInvoiceA = Invoice::create([
            'tenancy_id' => $tenancyA->id,
            'invoice_type_id' => $this->rentInvoiceTypeId,
            'invoice_status_id' => $this->paidInvoiceStatusId,
            'invoice_number' => 'INV-A-001',
            'amount' => 1250000,
            'due_date' => now()->subDays(20)->toDateString(),
            'paid_at' => now()->subDays(18),
        ]);

        Payment::create([
            'invoice_id' => $paidInvoiceA->id,
            'payment_status_id' => $this->paidPaymentStatusId,
            'payment_method_id' => $this->transferPaymentMethodId,
            'payment_reference' => 'PAY-TENANT-A-001',
            'amount' => 1250000,
            'paid_at' => now()->subDays(18),
        ]);

        Invoice::create([
            'tenancy_id' => $tenancyA->id,
            'invoice_type_id' => $this->rentInvoiceTypeId,
            'invoice_status_id' => $this->unpaidInvoiceStatusId,
            'invoice_number' => 'INV-A-002',
            'amount' => 350000,
            'due_date' => now()->addDays(10)->toDateString(),
        ]);

        GatePass::create([
            'tenancy_id' => $tenancyA->id,
            'gate_pass_status_id' => $this->activeGatePassStatusId,
            'verified_by' => $admin->id,
            'visitor_name' => 'Seyi Visitor',
            'access_code' => 'ES-A100',
            'expected_arrival' => now()->addHours(2),
            'expires_at' => now()->addHours(8),
        ]);

        MaintenanceRequest::create([
            'tenancy_id' => $tenancyA->id,
            'maintenance_status_id' => $this->openMaintenanceStatusId,
            'maintenance_priority_id' => $this->normalPriorityId,
            'title' => 'Kitchen sink leak in Flat 4B',
            'description' => 'Minor drip under kitchen sink.',
        ]);

        // Tenant B: sensitive records that MUST NEVER leak to Tenant A
        $paidInvoiceB = Invoice::create([
            'tenancy_id' => $tenancyB->id,
            'invoice_type_id' => $this->rentInvoiceTypeId,
            'invoice_status_id' => $this->paidInvoiceStatusId,
            'invoice_number' => 'INV-B-999',
            'amount' => 3200000,
            'due_date' => now()->subDays(5)->toDateString(),
            'paid_at' => now()->subDays(4),
        ]);

        Payment::create([
            'invoice_id' => $paidInvoiceB->id,
            'payment_status_id' => $this->paidPaymentStatusId,
            'payment_method_id' => $this->transferPaymentMethodId,
            'payment_reference' => 'PAY-SECRET-B-999',
            'amount' => 3200000,
            'paid_at' => now()->subDays(4),
        ]);

        GatePass::create([
            'tenancy_id' => $tenancyB->id,
            'gate_pass_status_id' => $this->activeGatePassStatusId,
            'verified_by' => $admin->id,
            'visitor_name' => 'Private Guest B',
            'access_code' => 'ES-B999',
            'expected_arrival' => now()->addHours(1),
            'expires_at' => now()->addHours(6),
        ]);

        MaintenanceRequest::create([
            'tenancy_id' => $tenancyB->id,
            'maintenance_status_id' => $this->openMaintenanceStatusId,
            'maintenance_priority_id' => $this->highPriorityId,
            'title' => 'Secret Flat 5A issue',
            'description' => 'Must not leak.',
        ]);

        $response = $this->actingAs($tenantA)->get(route('dashboard'));

        $response->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('dashboard_role', 'tenant')
                ->where('workspace.active_estate.name', 'Lekki Gardens Phase 2')
                ->where('workspace.available_estates', [])
                ->where('tenant_dashboard.has_active_tenancy', true)
                ->where('tenant_dashboard.lease.unit_title', 'Flat 4B')
                ->where('tenant_dashboard.lease.block_name', 'Block A')
                ->where('tenant_dashboard.billing.current_balance', 350000)
                ->where('tenant_dashboard.billing.status', 'Due')
                ->where('tenant_dashboard.active_gate_passes_count', 1)
                ->has('tenant_dashboard.gate_passes', 1)
                ->where('tenant_dashboard.gate_passes.0.access_code', 'ES-A100')
                ->where('tenant_dashboard.open_maintenance_count', 1)
                ->has('tenant_dashboard.maintenance_requests', 1)
                ->where('tenant_dashboard.maintenance_requests.0.title', 'Kitchen sink leak in Flat 4B')
                ->has('tenant_dashboard.payment_history', 1)
                ->where('tenant_dashboard.payment_history.0.reference', 'PAY-TENANT-A-001')
                ->missing('admin_dashboard')
                ->missing('lookups')
            );

        $serialized = json_encode($response->viewData('page')['props']);
        $this->assertStringNotContainsString('PAY-SECRET-B-999', (string) $serialized);
        $this->assertStringNotContainsString('ES-B999', (string) $serialized);
        $this->assertStringNotContainsString('Secret Flat 5A issue', (string) $serialized);
        $this->assertStringNotContainsString('Flat 5A', (string) $serialized);
    }

    public function test_admin_dashboard_scopes_metrics_strictly_to_active_estate(): void
    {
        $admin = $this->createUserWithRole($this->adminRole, 'Chinedu', 'Okafor', 'admin@estate.ng');
        $otherAdmin = $this->createUserWithRole($this->adminRole, 'Other', 'Owner', 'other@estate.ng');
        $tenantOne = $this->createUserWithRole($this->tenantRole, 'Bola', 'Ade', 'bola@resident.ng');
        $tenantTwo = $this->createUserWithRole($this->tenantRole, 'Kemi', 'Ola', 'kemi@resident.ng');

        $estateOne = Estate::create([
            'name' => 'Ikoyi Terraces',
            'address' => '10 Bourdillon',
            'city' => 'Ikoyi',
            'state_id' => $this->state->id,
        ]);
        $admin->estates()->attach($estateOne->id);

        $estateTwo = Estate::create([
            'name' => 'Unrelated Estate',
            'address' => '99 Banana Island',
            'city' => 'Lagos',
            'state_id' => $this->state->id,
        ]);
        $otherAdmin->estates()->attach($estateTwo->id);

        $blockOne = Block::create(['estate_id' => $estateOne->id, 'name' => 'Wing A']);
        $blockTwo = Block::create(['estate_id' => $estateTwo->id, 'name' => 'Tower Z']);

        $occupiedUnit = Unit::create([
            'estate_id' => $estateOne->id,
            'block_id' => $blockOne->id,
            'unit_type_id' => $this->unitType->id,
            'unit_status_id' => $this->occupiedStatus->id,
            'title' => 'Suite 101',
            'bedrooms' => 3,
            'bathrooms' => 3,
        ]);

        Unit::create([
            'estate_id' => $estateOne->id,
            'block_id' => $blockOne->id,
            'unit_type_id' => $this->unitType->id,
            'unit_status_id' => $this->vacantStatus->id,
            'title' => 'Suite 102',
            'bedrooms' => 2,
            'bathrooms' => 2,
        ]);

        $otherUnit = Unit::create([
            'estate_id' => $estateTwo->id,
            'block_id' => $blockTwo->id,
            'unit_type_id' => $this->unitType->id,
            'unit_status_id' => $this->occupiedStatus->id,
            'title' => 'Penthouse Z',
            'bedrooms' => 5,
            'bathrooms' => 5,
        ]);

        $tenancyOne = Tenancy::create([
            'user_id' => $tenantOne->id,
            'property_id' => $occupiedUnit->id,
            'tenancy_status_id' => $this->activeTenancyStatusId,
            'move_in_date' => now()->subMonth()->toDateString(),
            'rent_amount' => 1800000,
        ]);

        $tenancyTwo = Tenancy::create([
            'user_id' => $tenantTwo->id,
            'property_id' => $otherUnit->id,
            'tenancy_status_id' => $this->activeTenancyStatusId,
            'move_in_date' => now()->subMonth()->toDateString(),
            'rent_amount' => 9500000,
        ]);

        $invoiceOne = Invoice::create([
            'tenancy_id' => $tenancyOne->id,
            'invoice_type_id' => $this->rentInvoiceTypeId,
            'invoice_status_id' => $this->paidInvoiceStatusId,
            'invoice_number' => 'INV-E1-001',
            'amount' => 1800000,
            'due_date' => now()->toDateString(),
            'paid_at' => now(),
        ]);

        Payment::create([
            'invoice_id' => $invoiceOne->id,
            'payment_status_id' => $this->paidPaymentStatusId,
            'payment_method_id' => $this->transferPaymentMethodId,
            'payment_reference' => 'PAY-E1-001',
            'amount' => 1800000,
            'paid_at' => now(),
        ]);

        $invoiceTwo = Invoice::create([
            'tenancy_id' => $tenancyTwo->id,
            'invoice_type_id' => $this->rentInvoiceTypeId,
            'invoice_status_id' => $this->paidInvoiceStatusId,
            'invoice_number' => 'INV-E2-999',
            'amount' => 9500000,
            'due_date' => now()->toDateString(),
            'paid_at' => now(),
        ]);

        Payment::create([
            'invoice_id' => $invoiceTwo->id,
            'payment_status_id' => $this->paidPaymentStatusId,
            'payment_method_id' => $this->transferPaymentMethodId,
            'payment_reference' => 'PAY-E2-999',
            'amount' => 9500000,
            'paid_at' => now(),
        ]);

        MaintenanceRequest::create([
            'tenancy_id' => $tenancyOne->id,
            'maintenance_status_id' => $this->openMaintenanceStatusId,
            'maintenance_priority_id' => $this->highPriorityId,
            'title' => 'Generator transfer switch',
            'description' => 'Needs urgent inspection.',
        ]);

        MaintenanceRequest::create([
            'tenancy_id' => $tenancyTwo->id,
            'maintenance_status_id' => $this->openMaintenanceStatusId,
            'maintenance_priority_id' => $this->highPriorityId,
            'title' => 'Unrelated estate leak',
            'description' => 'Should never appear in Estate 1.',
        ]);

        GatePass::create([
            'tenancy_id' => $tenancyOne->id,
            'gate_pass_status_id' => $this->activeGatePassStatusId,
            'verified_by' => $admin->id,
            'visitor_name' => 'Estate 1 Guest',
            'access_code' => 'ES-E101',
            'expected_arrival' => now()->addHour(),
            'expires_at' => now()->addHours(4),
        ]);

        $this->actingAs($admin)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('dashboard_role', 'admin')
                ->where('admin_dashboard.metrics.total_units', 2)
                ->where('admin_dashboard.metrics.occupied_units', 1)
                ->where('admin_dashboard.metrics.vacant_units', 1)
                ->where('admin_dashboard.metrics.occupancy_rate', 50)
                ->where('admin_dashboard.metrics.rent_collected_month', 1800000)
                ->where('admin_dashboard.metrics.open_maintenance_count', 1)
                ->where('admin_dashboard.metrics.high_priority_maintenance_count', 1)
                ->where('admin_dashboard.metrics.active_tenancies_count', 1)
                ->where('admin_dashboard.metrics.active_gate_passes_count', 1)
                ->has('admin_dashboard.monthly_collections', 6)
                ->has('admin_dashboard.recent_payments', 1)
                ->where('admin_dashboard.recent_payments.0.reference', 'PAY-E1-001')
                ->has('admin_dashboard.open_maintenance', 1)
                ->where('admin_dashboard.open_maintenance.0.title', 'Generator transfer switch')
                ->where('admin_dashboard.portfolio_snapshot.estate_name', 'Ikoyi Terraces')
                ->missing('tenant_dashboard')
            );
    }

    public function test_tenant_cannot_access_admin_estate_or_property_routes(): void
    {
        $tenant = $this->createUserWithRole($this->tenantRole, 'Sade', 'Akin', 'sade@resident.ng');

        $this->actingAs($tenant)->get(route('properties.index'))->assertForbidden();
        $this->actingAs($tenant)->get(route('users.index'))->assertForbidden();
        $this->actingAs($tenant)->post(route('estates.store'), [
            'name' => 'Unauthorized Estate',
            'state_id' => $this->state->id,
        ])->assertForbidden();
    }
}
