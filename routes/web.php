<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\InventoryController;
use Illuminate\Support\Facades\Route;

// Dashboard Routes
Route::get('/', [DashboardController::class, 'index']);

// Inventort Routes
Route::get('/inventory', [InventoryController::class, 'index']);

// Employee Routes
Route::get('/employees', [EmployeeController::class, 'index']);
Route::post('/employees', [EmployeeController::class, 'store']);

// Route::middleware(['auth', 'verified'])->group(function () {
//     Route::get('/', 'home');
// });

require __DIR__.'/settings.php';
