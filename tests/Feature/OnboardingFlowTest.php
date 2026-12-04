<?php

namespace Tests\Feature;

use App\Models\Block;
use App\Models\Estate;
use App\Models\Role;
use App\Models\State;
use App\Models\Unit;
use App\Models\UnitStatus;
use App\Models\UnitType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class OnboardingFlowTest extends TestCase
{
    use RefreshDatabase;

    private Role $adminRole;

    private State $state;

    private UnitType $unitType;

    private UnitStatus $vacantStatus;

    protected function setUp(): void
    {
        parent::setUp();

        $this->adminRole = Role::create([
            'name' => 'Admin',
            'description' => 'System-wide access',
        ]);

        $this->state = new State;
        $this->state->name = 'Lagos';
        $this->state->save();

        $this->unitType = UnitType::create([
            'name' => 'Apartment',
        ]);

        $this->vacantStatus = UnitStatus::create([
            'name' => 'Vacant',
        ]);
    }

    private function createAdminUser(string $email = 'admin@estate.ng'): User
    {
        $user = new User([
            'first_name' => 'Chinedu',
            'last_name' => 'Okafor',
            'email' => $email,
            'password' => Hash::make('password'),
            'account_type' => 'company',
            'role_id' => $this->adminRole->id,
        ]);
        $user->email_verified_at = now();
        $user->save();

        return $user;
    }

    public function test_fresh_admin_can_complete_three_step_onboarding_pipeline_to_dashboard(): void
    {
        $user = $this->createAdminUser();

        // Initial dashboard state: no active estate (Step 1)
        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('workspace.active_estate', null)
            );

        // Step 1: POST /estates
        $estateResponse = $this->actingAs($user)
            ->from(route('dashboard'))
            ->post('/estates', [
                'name' => 'Lekki Gardens Phase 2',
                'city' => 'Lekki',
                'state_id' => $this->state->id,
            ]);

        $estateResponse
            ->assertRedirect(route('dashboard'))
            ->assertSessionHasNoErrors()
            ->assertSessionHas('success');

        $estate = Estate::where('name', 'Lekki Gardens Phase 2')->first();

        $this->assertNotNull($estate);
        $this->assertSame('Lekki', $estate->city);
        $this->assertSame($this->state->id, $estate->state_id);
        $this->assertDatabaseHas('estate_user', [
            'estate_id' => $estate->id,
            'user_id' => $user->id,
        ]);
        $estateResponse->assertSessionHas('active_estate_id', $estate->id);

        // Dashboard transitions to Step 2 (blocks_count === 0)
        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('workspace.active_estate.id', $estate->id)
                ->where('workspace.active_estate.name', 'Lekki Gardens Phase 2')
                ->where('workspace.active_estate.blocks_count', 0)
                ->where('workspace.active_estate.units_count', 0)
            );

        // Step 2: POST /blocks
        $blockResponse = $this->actingAs($user)
            ->from(route('dashboard'))
            ->post('/blocks', [
                'estate_id' => $estate->id,
                'name' => 'Block A',
            ]);

        $blockResponse
            ->assertRedirect(route('dashboard'))
            ->assertSessionHasNoErrors()
            ->assertSessionHas('success');

        $block = Block::where('estate_id', $estate->id)->where('name', 'Block A')->first();
        $this->assertNotNull($block);

        // Dashboard transitions to Step 3 (blocks_count === 1, units_count === 0)
        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('workspace.active_estate.id', $estate->id)
                ->where('workspace.active_estate.blocks_count', 1)
                ->where('workspace.active_estate.units_count', 0)
                ->where('workspace.active_estate.blocks.0.id', $block->id)
                ->where('workspace.active_estate.blocks.0.name', 'Block A')
            );

        // Step 3: POST /units (exact onboarding payload: omits is_new_location & unit_status_id)
        $unitResponse = $this->actingAs($user)
            ->from(route('dashboard'))
            ->post('/units', [
                'estate_id' => $estate->id,
                'block_id' => $block->id,
                'unit_type_id' => $this->unitType->id,
                'title' => 'Flat 101',
                'bedrooms' => 3,
                'bathrooms' => 2,
            ]);

        $unitResponse
            ->assertRedirect(route('dashboard'))
            ->assertSessionHasNoErrors()
            ->assertSessionHas('success');

        $unit = Unit::where('estate_id', $estate->id)
            ->where('block_id', $block->id)
            ->where('title', 'Flat 101')
            ->first();

        $this->assertNotNull($unit);
        $this->assertSame($this->unitType->id, $unit->unit_type_id);
        $this->assertSame($this->vacantStatus->id, $unit->unit_status_id);
        $this->assertSame(3, $unit->bedrooms);
        $this->assertSame(2, $unit->bathrooms);
        $this->assertStringStartsWith('PROP-', $unit->property_code);

        // Dashboard unlocks main workspace (blocks_count === 1, units_count === 1)
        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('workspace.active_estate.id', $estate->id)
                ->where('workspace.active_estate.blocks_count', 1)
                ->where('workspace.active_estate.units_count', 1)
            );
    }

    public function test_unit_creation_with_on_the_fly_new_location_still_succeeds(): void
    {
        $user = $this->createAdminUser('drawer@estate.ng');

        $response = $this->actingAs($user)
            ->from(route('properties.index'))
            ->post('/units', [
                'is_new_location' => true,
                'new_estate_name' => 'Victoria Island Courts',
                'new_estate_address' => '14 Adeola Odeku Street',
                'new_estate_city' => 'Victoria Island',
                'new_estate_state_id' => $this->state->id,
                'new_block_name' => 'Tower 1',
                'title' => 'Penthouse 1',
                'unit_type_id' => $this->unitType->id,
                'unit_status_id' => $this->vacantStatus->id,
                'bedrooms' => 4,
                'bathrooms' => 4,
            ]);

        $response
            ->assertRedirect(route('properties.index'))
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('estates', [
            'name' => 'Victoria Island Courts',
            'city' => 'Victoria Island',
            'state_id' => $this->state->id,
        ]);
        $this->assertDatabaseHas('blocks', ['name' => 'Tower 1']);
        $this->assertDatabaseHas('units', ['title' => 'Penthouse 1']);
    }

    public function test_estate_creation_validates_required_fields(): void
    {
        $user = $this->createAdminUser('validation@estate.ng');

        $this->actingAs($user)
            ->from(route('dashboard'))
            ->post('/estates', [
                'name' => '',
                'state_id' => '',
            ])
            ->assertRedirect(route('dashboard'))
            ->assertSessionHasErrors(['name', 'state_id']);

        $this->assertDatabaseCount('estates', 0);
    }

    public function test_user_cannot_create_block_or_unit_in_another_users_estate(): void
    {
        $owner = $this->createAdminUser('owner@estate.ng');
        $otherAdmin = $this->createAdminUser('other@estate.ng');

        $estate = Estate::create([
            'name' => 'Owner Estate',
            'address' => '',
            'city' => 'Ikoyi',
            'state_id' => $this->state->id,
        ]);
        $owner->estates()->attach($estate->id);

        $block = Block::create([
            'estate_id' => $estate->id,
            'name' => 'Owner Block',
        ]);

        $this->actingAs($otherAdmin)
            ->post('/blocks', [
                'estate_id' => $estate->id,
                'name' => 'Unauthorized Block',
            ])
            ->assertSessionHasErrors(['estate_id']);

        $this->actingAs($otherAdmin)
            ->post('/units', [
                'estate_id' => $estate->id,
                'block_id' => $block->id,
                'unit_type_id' => $this->unitType->id,
                'title' => 'Unauthorized Flat',
                'bedrooms' => 2,
                'bathrooms' => 2,
            ])
            ->assertSessionHasErrors(['estate_id']);

        $this->assertDatabaseMissing('blocks', ['name' => 'Unauthorized Block']);
        $this->assertDatabaseMissing('units', ['title' => 'Unauthorized Flat']);
    }
}
