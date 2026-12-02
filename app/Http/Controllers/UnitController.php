<?php

namespace App\Http\Controllers;

use App\Models\Unit;
use App\Models\UnitType;
use App\Models\UnitStatus;
use App\Models\Estate;
use App\Models\Block;
use App\Models\State;
use App\Http\Requests\StoreUnitRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class UnitController extends Controller
{
 
    public function index(Request $request): Response
    {
        // 1. Security: Get the IDs of the estates this user is allowed to see
        // Assuming you have an 'estates()' relationship on your User model
        $userEstateIds = $request->user()->estates()->pluck('estates.id');

        // 2. The Master Query: Fetch units securely with eager loading
        $units = Unit::with([
            'estate:id,name', 
            'block:id,name', 
            'type:id,name', 
            'status:id,name'
        ])
        ->whereIn('estate_id', $userEstateIds) // Only show units they own/manage
        ->latest() // Order by newest first
        ->paginate(10) // Only send 10 to the frontend at a time
        ->withQueryString(); // Preserves URL filters when clicking "Next Page"

        // 3. The Drawer Lookups: Data needed for the "Add New Unit" slide-over
       
        $unitTypes = UnitType::select('id', 'name')->get();
        $unitStatuses = UnitStatus::select('id', 'name')->get();

        $states = State::select('id', 'name')->get();

        // 4. Send to React
        return Inertia::render('Properties/Index', [
            'units' => $units,
            // 'estates' => $estates,
            'unitTypes' => $unitTypes,
            'unitStatuses' => $unitStatuses,
            'states' => $states,
        ]);
    }

    public function store(StoreUnitRequest $request): RedirectResponse
    {
        // 1. Get the validated data
        $validated = $request->validated();

        // 2. Start the Database Transaction
        DB::transaction(function () use (&$validated, $request) {
            
            // 3. The "On-the-Fly" Intercept
            // If the frontend sent 'is_new_location' as true, we create the parents first.
            if ($request->boolean('is_new_location')) {
                
                // A. Create the Estate
                $estate = Estate::create([
                    'name' => $validated['new_estate_name'],
                    'address'  => $validated['new_estate_address'], 
                    'city'     => $validated['new_estate_city'],
                    'state_id' => $validated['new_estate_state_id'],
                ]);

                // B. Attach the current user as an admin/manager of this new estate
                $request->user()->estates()->attach($estate->id);

                // C. Create the Block inside the new Estate
                $block = Block::create([
                    'name' => $validated['new_block_name'],
                    'estate_id' => $estate->id,
                ]);

                // D. Swap the IDs in the validated array so the Unit knows where to go
                $validated['estate_id'] = $estate->id;
                $validated['block_id'] = $block->id;
            }

            // 4. Create the Unit
            // Because we swapped the IDs above if it was a new location, 
            // this single create method now works flawlessly for both scenarios!
            Unit::create([
                'estate_id' => $validated['estate_id'],
                'block_id' => $validated['block_id'],
                'address' => $validated['new_estate_address'], // <-- Added
                'city'    => $validated['new_estate_city'],
                'title' => $validated['title'],
                'unit_type_id' => $validated['unit_type_id'],
                'unit_status_id' => $validated['unit_status_id'],
                'bedrooms' => $validated['bedrooms'],
                'bathrooms' => $validated['bathrooms'],
            ]);
        });

        // 5. Return back to the drawer page with a success message
        return back()->with('success', 'Unit successfully created!');
    }

    public function update(StoreUnitRequest $request, Unit $unit): RedirectReponse
    {
        $validated = $request->validated();
        DB::transaction(function () use (&$validated, $request, $unit){
            if($request->boolean('is_new_location')){
                $estate = Estate::create([
                    'name' => $validated['new_estate_name'],
                    'address' => $validated['new_estate_address'], 
                    'city' => $validated['new_estate_city'],
                    'state_id' => $validated['new_estate_state_id'],
                ]);

                $request->user()->estates()->attach($estate->id);
                $block = Block::create([
                    'name' => $validated['new_block_name'],
                    'estate_id' => $estate->id,
                ]);
                $validated['estate_id'] = $estate->id;
                $validated['block_id'] = $block->id;
            }

            $unit->update([
                'estate_id' => $validated['estate_id'],
                'block_id' => $validated['block_id'],
                'title' => $validated['title'],
                'unit_type_id' => $validated['unit_type_id'],
                'unit_status_id' => $validated['unit_status_id'],
                'bedrooms' => $validated['bedrooms'],
                'bathrooms' => $validated['bathrooms'],
            ]);
            return back()->with('success', 'Unit successfully updated!');
        });
    }
}