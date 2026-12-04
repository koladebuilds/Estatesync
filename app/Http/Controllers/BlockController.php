<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBlockRequest;
use App\Models\Block;
use Illuminate\Http\RedirectResponse;

class BlockController extends Controller
{
    public function store(StoreBlockRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        Block::create([
            'estate_id' => $validated['estate_id'],
            'name' => $validated['name'],
        ]);

        $request->session()->put('active_estate_id', (int) $validated['estate_id']);

        return to_route('dashboard')->with('success', 'Block created successfully!');
    }
}
