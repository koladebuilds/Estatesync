<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class PropertyController extends Controller
{
    public function index()
    {
        return Inertia::render('Properties/Index', [
            // // 'units' => Unit::latest()->paginate(12),

            // 'estates' => fn() => Estate::all(['id', 'name']),
            // 'unitTypes' =>fn() => UnitTypes::all('id', 'name'),
            // 'unitStatuses' => fn() => UnitStatuses::all('id', 'name'),

        ]);
    }

    public function getBlocksByEstate($estateId)
    {
        $blocks = Block::where('estate_id', $estateId)->get(['id', 'name']);
        return response() -> json($blocks);
    }
}
