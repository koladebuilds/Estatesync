<?php

namespace App\Http\Controllers;

use App\Models\Estate;
use App\Http\Requests\StoreEstateRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class EstateController extends Controller
{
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
                    // Note: If your Estate table requires other fields (like city/state), 
                    // you will need to add those to your form or make them nullable in the DB.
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

    public function switchContext(Request $request)
    {
        $request->validate([
            'estate_id' => [
                'required',
                'integer',
                // SECURITY FIX: Ensure the estate is explicitly attached to THIS user
                Rule::exists('estate_user', 'estate_id')->where(function ($query) use ($request) {
                    return $query->where('user_id', $request->user()->id);
                }),
            ],
        ]);

        $request->session()->put('active_estate_id', $request->estate_id);

        return back()->with('success', 'Estate context updated.');
    }

    // Add this right below your switchContext method
    public function getBlocks(Estate $estate)
    {
        // Fetch only the blocks for this specific estate, returning just the ID and Name
        $blocks = $estate->blocks()->select('id', 'name')->get();
        
        return response()->json($blocks);
    }
}