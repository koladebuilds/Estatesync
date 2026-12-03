<?php

namespace App\Http\Controllers;

use App\Models\State;
use App\Models\UnitType;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Dashboard', [
            'lookups' => [
                'states' => State::query()
                    ->orderBy('name')
                    ->get(['id', 'name']),
                'unit_types' => UnitType::query()
                    ->orderBy('name')
                    ->get(['id', 'name']),
            ],
        ]);
    }
}
