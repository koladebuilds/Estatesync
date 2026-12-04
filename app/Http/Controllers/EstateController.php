<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreEstateRequest;
use App\Models\Estate;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class EstateController extends Controller
{
    public function store(StoreEstateRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $estate = DB::transaction(function () use ($validated, $request): Estate {
            $estate = Estate::create([
                'name' => $validated['name'],
                'address' => $validated['address'] ?? '',
                'city' => $validated['city'] ?? null,
                'state_id' => $validated['state_id'],
            ]);

            $request->user()->estates()->attach($estate->id);

            return $estate;
        });

        $request->session()->put('active_estate_id', $estate->id);

        return to_route('dashboard')->with('success', 'Workspace created successfully!');
    }

    public function switchContext(Request $request): RedirectResponse
    {
        $request->validate([
            'estate_id' => [
                'required',
                'integer',
                Rule::exists('estate_user', 'estate_id')->where(function ($query) use ($request) {
                    return $query->where('user_id', $request->user()->id);
                }),
            ],
        ]);

        $request->session()->put('active_estate_id', $request->integer('estate_id'));

        return back()->with('success', 'Estate context updated.');
    }

    public function getBlocks(Estate $estate): JsonResponse
    {
        $blocks = $estate->blocks()->select('id', 'name')->get();

        return response()->json($blocks);
    }
}
