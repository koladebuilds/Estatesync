<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth; // Brings in the Auth helper

class DashboardController extends Controller
{
    public function index()
    {
     return Inertia::render('Dashboard');
    }
}