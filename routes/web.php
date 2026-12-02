<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\PropertyController;
use App\Http\Controllers\EstateController;
use App\Http\Controllers\BlockController;
use App\Http\Controllers\UnitController;
use App\Http\Controllers\Request;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
});


Route::middleware(['auth', 'role:Admin,Manager'])->group(function (){
    Route::get('/users', [UserController::class, 'index'])->name('users.index');
    Route::post('/create-users', [UserController::class, 'store'])->name('users.store');
    Route::get('/properties', [UnitController::class, 'index'])->name('properties.index');
    Route::get('/api/estates/{estate}/blocks', [EstateController::class, 'getBlocks'])->name('estates.blocks');
    Route::post('/estates', [EstateController::class, 'store'])->name('estates.index');
    Route::post('/estates/switch', [EstateController::class, 'switchContext'])->name('estates.switch');
    Route::post('/blocks', [BlockController::class, 'store'])->name('blocks.store');
    Route::post('/units', [UnitController::class, 'store'])->name('units.store');
    Route::put('/units/{units}', [UnitController::class, 'update'])->name('units.update');
});

Route::middleware(['auth', 'role:Admin,Manager,Staff,Tenant'])->group(function (){
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
});




require __DIR__.'/auth.php';
