<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUnitRequest;
use App\Models\Block;
use App\Models\Estate;
use App\Models\State;
use App\Models\Unit;
use App\Models\UnitStatus;
use App\Models\UnitType;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class UnitController extends Controller
{
    public function index(Request $request): Response
    {
        $userEstateIds = $request->user()->estates()->pluck('estates.id');

        $units = Unit::with([
            'estate:id,name',
            'block:id,name',
            'type:id,name',
            'status:id,name',
        ])
            ->whereIn('estate_id', $userEstateIds)
            ->latest()
            ->paginate(10)
            ->withQueryString();

        $unitTypes = UnitType::select('id', 'name')->get();
        $unitStatuses = UnitStatus::select('id', 'name')->get();
        $states = State::select('id', 'name')->get();

        return Inertia::render('Properties/Index', [
            'units' => $units,
            'unitTypes' => $unitTypes,
            'unitStatuses' => $unitStatuses,
            'states' => $states,
        ]);
    }

    public function store(StoreUnitRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        DB::transaction(function () use (&$validated, $request): void {
            if ($request->boolean('is_new_location')) {
                $estate = Estate::create([
                    'name' => $validated['new_estate_name'],
                    'address' => $validated['new_estate_address'] ?? '',
                    'city' => $validated['new_estate_city'] ?? null,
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

            $unitStatusId = $validated['unit_status_id']
                ?? UnitStatus::query()->firstOrCreate(['name' => 'Vacant'])->id;

            Unit::create([
                'estate_id' => $validated['estate_id'],
                'block_id' => $validated['block_id'],
                'title' => $validated['title'],
                'unit_type_id' => $validated['unit_type_id'],
                'unit_status_id' => $unitStatusId,
                'bedrooms' => $validated['bedrooms'],
                'bathrooms' => $validated['bathrooms'],
                'floor_number' => $validated['floor_number'] ?? null,
            ]);
        });

        return back(fallback: route('dashboard'))->with('success', 'Unit successfully created!');
    }

    public function update(StoreUnitRequest $request, Unit $unit): RedirectResponse
    {
        $validated = $request->validated();

        DB::transaction(function () use (&$validated, $request, $unit): void {
            if ($request->boolean('is_new_location')) {
                $estate = Estate::create([
                    'name' => $validated['new_estate_name'],
                    'address' => $validated['new_estate_address'] ?? '',
                    'city' => $validated['new_estate_city'] ?? null,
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
                'unit_status_id' => $validated['unit_status_id'] ?? $unit->unit_status_id,
                'bedrooms' => $validated['bedrooms'],
                'bathrooms' => $validated['bathrooms'],
                'floor_number' => $validated['floor_number'] ?? $unit->floor_number,
            ]);
        });

        return back(fallback: route('dashboard'))->with('success', 'Unit successfully updated!');
    }
}
