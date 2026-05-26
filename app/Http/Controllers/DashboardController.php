<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth; // Brings in the Auth helper

class DashboardController extends Controller
{
    public function index()
    {
     
        $userRole = Auth::user()->role;

        return Inertia::render('Dashboard', [
            'role' => $userRole 
        ]);
    }
}