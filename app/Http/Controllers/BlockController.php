<?php

namespace App\Http\Controllers;

use App\Models\Block;
use App\Http\Requests\StoreBlockRequest;
use Illuminate\Http\Request;

class BlockController extends Controller
{
    //
    public function store(StoreBlockRequest $request)
    {
        $validated = $request->validated();

        Block::create($validated);

        return redirect()->route('dashboard')->with('success', 'Property successfully Configure!');
    }
}
